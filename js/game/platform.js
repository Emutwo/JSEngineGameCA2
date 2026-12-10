import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js"
import PlayerController from "./playercontroller.js";

class Platform extends GameObject
{
    constructor(x, y, width, height, oneWay = false, color = "green")
    {
        super(x, y);
        this.oneWay = oneWay
        this.addComponent(new Renderer(color, width, height));
    }
}
export default Platform;