import Component from "../engine/component.js";
import Input from "../engine/input.js";
class PlayerController extends Component
{

    constructor()
    {
        super();
        this.speed = 200;
    }
    update(deltaTime)
    {
        const input = this.gameObject.getComponent(Input)
        if(input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD'))
        {
            this.gameObject.x += this.speed * deltaTime;
        }
        if(input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA'))
        {
            this.gameObject.x -= this.speed * deltaTime;
        }
    }
}

export default PlayerController;