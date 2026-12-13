import Component from "../engine/component.js";
import Input from "../engine/input.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import Animator from "../engine/Animator.js";
class PlayerController extends Component
{

    constructor()
    {
        super();
        this.baseSpeed = 300;
        this.speed = this.baseSpeed;
        this.boostTimer = 0;
        this.jumpSpeed = 700;
        this.previousBottom = 0;
        this.dropTimer = 0;
        this.isOnGround = false;
        this.hasJumped = false;
    }
    update(deltaTime)
    {
        const input = this.gameObject.getComponent(Input)
        const renderer = this.gameObject.getComponent(Renderer);
        const physics = this.gameObject.getComponent(Physics);
        const animator = this.gameObject.getComponent(Animator);

        if(this.boostTimer > 0)
        {
            this.boostTimer -=deltaTime;
            if(this.boostTimer <= 0)
            {
                this.speed = this.baseSpeed;
                renderer.color = 'blue';
            }
        }
        //movement
        const startX = this.gameObject.x;
        if(input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD'))
        {
            this.gameObject.x += this.speed * deltaTime;
            this.gameObject.direction = 1;
        }
        if(input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA'))
        {
            this.gameObject.x -= this.speed * deltaTime;
            this.gameObject.direction = -1;
        }

        //gets the edges of the canvas and stops player movement there
        //0 being the left, canvas width - renderer width being the right
        const canvas = this.gameObject.game.canvas;
        this.gameObject.x = Math.max(0, Math.min(this.gameObject.x, canvas.width - renderer.width));

        const isMoving = this.gameObject.x !== startX;
        animator.setAnimation(isMoving ? 'run' : 'idle');

        this.dropTimer -= deltaTime;

        if(this.isOnGround && (input.isKeyDown('KeyS') || input.isKeyDown('ArrowDown')))
        {
            this.dropTimer = 0.2;
        }

        this.isOnGround = false;
        //reduce the hitbox size by the difference between the size of the sprite and the animator(hard coded since the
        //engine cannot determine the sprite size)
        const playerLeft = this.gameObject.x + this.gameObject.hitSide;
        const playerRight = this.gameObject.x + renderer.width - this.gameObject.hitSide;
        const playerBottom = this.gameObject.y + renderer.height;

        for(const platform of this.gameObject.game.platforms)
        {
            const platformRenderer = platform.getComponent(Renderer);
            const platformLeft = platform.x;
            const platformRight = platform.x + platformRenderer.width;
            const platformTop = platform.y;

            //is it overlapping? is it falling? is the players bottom below the top of a platform?
            //was the player above the surface last frame? -> this one is important because without it, assuming the player
            //underneath another platform, they may get teleported to the top of it
            //isFalling also only tracks downward momentum so we can jump through the bottom of our platforms
            const overlappingHorizontal = playerRight > platformLeft && playerLeft < platformRight;
            const isFalling = physics.velocity.y >= 0;
            const reachedTop = playerBottom >= platformTop;
            const wasAbove = this.previousBottom <= platformTop + 1;


            if(overlappingHorizontal && isFalling && reachedTop && wasAbove && (this.dropTimer <= 0 || !platform.oneWay))
            {
                this.gameObject.y = platformTop - renderer.height;
                physics.velocity.y = 0;
                this.isOnGround = true;
                this.hasJumped = false;
            }
        }

        if((input.isKeyDown('Space') || input.isKeyDown('KeyW')) && this.isOnGround && !this.hasJumped)
        {
            physics.velocity.y = -this.jumpSpeed;
            this.hasJumped = true;
        }


        this.previousBottom = this.gameObject.y + renderer.height;
    }
}

export default PlayerController;