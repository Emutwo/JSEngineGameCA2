import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import PlayerController from "./playercontroller.js";

class Player extends GameObject
{
    constructor(x, y)
    {
        super(x, y);
        this.addComponent(new PlayerController());
        this.addComponent(new Renderer("blue", 100, 100));
        this.addComponent(new Input());
    }
}
export default Player;