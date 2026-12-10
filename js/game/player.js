import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import PlayerController from "./playercontroller.js";
import Physics from '../engine/physics.js';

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
}
export default Player;