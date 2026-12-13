import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js"
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js";

class Platform extends GameObject
{
    constructor(x, y, width, height, oneWay = false, image = null)
    {
        super(x, y);
        this.oneWay = oneWay
        this.addComponent(new HorizontalTileRenderer('green', width, height, image));
    }
}
export default Platform;