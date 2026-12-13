import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import Physics from '../engine/physics.js';
import PlayerController from "./playercontroller.js";
import Animator from "../engine/Animator.js";
import Animation from "../engine/Animation.js";
import { Images } from "../engine/resources.js";


class Player extends GameObject
{
    constructor(x, y)
    {
        super(x, y);
        this.direction = 1;
        this.hitSide = 19;
        this.hitTop = 20;
        const width = 64;
        const height = 64;
        const feetPadding = 8;
        const animator = new Animator('blue', width, height - feetPadding);
        this.addComponent(animator);
        animator.addAnimation('run', new Animation('blue', width, height, Images.playerRun, 16));
        animator.addAnimation('idle', new Animation('blue', width, height, Images.playerIdle, 6));
        animator.setAnimation('idle');
        this.addComponent(new Physics({x:0, y:0}, {x:0,y:0}, {x:0,y:1600}));
        this.addComponent(new PlayerController());
        this.addComponent(new Input());
    }

    respawn(x, y)
    {
        //get spawn position and remove any lingering momentum
        this.x = x;
        this.y = y;
        this.getComponent(Physics).velocity.x = 0;
        this.getComponent(Physics).velocity.y = 0;
        this.getComponent(PlayerController).previousBottom = this.y + this.getComponent(Renderer).height;
        this.getComponent(PlayerController).dropTimer = 0;
        this.getComponent(PlayerController).hasJumped = false;
    }
}
export default Player;