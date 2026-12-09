import Component from "../engine/component.js";
import Input from "../engine/input.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
class PlayerController extends Component
{

    constructor()
    {
        super();
        this.speed = 200;
        this.groundY = 550
        this.isOnGround = false;
    }
    update(deltaTime)
    {
        const input = this.gameObject.getComponent(Input)
        const renderer = this.gameObject.getComponent(Renderer);
        const physics = this.gameObject.getComponent(Physics);
        //movement
        if(input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD'))
        {
            this.gameObject.x += this.speed * deltaTime;
        }
        if(input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA'))
        {
            this.gameObject.x -= this.speed * deltaTime;
        }

        //gets the edges of the canvas and stops player movement there
        //0 being the left, canvas width - renderer width being the right
        const canvas = this.gameObject.game.canvas;
        this.gameObject.x = Math.max(0, Math.min(this.gameObject.x, canvas.width - renderer.width));

        const bottom = this.gameObject.y + renderer.height;
        if(bottom >=  this.groundY)
        {
            this.gameObject.y = this.groundY - renderer.height;
            physics.velocity.y = 0;
            this.isOnGround = true;
        }
        else
        {
            this.isOnGround = false;
        }

        if((input.isKeyDown('Space') || input.isKeyDown('KeyW')) && this.isOnGround)
        {
            physics.velocity.y = -this.speed;
        }
    }
}

export default PlayerController;