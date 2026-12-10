import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import Physics from '../engine/physics.js';
import PlayerController from "./playercontroller.js";


class Player extends GameObject
{
    constructor(x, y)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0}, {x:0,y:0}, {x:0,y:1600}));
        this.addComponent(new PlayerController());
        this.addComponent(new Renderer("blue", 50, 50));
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