import GameObject from "../engine/gameobject.js";
import Component from "../engine/component.js";
import Animation from "../engine/Animation.js";


class ExplosionTimer extends Component
{
    constructor(duration) {
        super();
        this.timeLeft = duration;
    }

    update(deltaTime)
    {
        this.timeLeft -= deltaTime;
        if(this.timeLeft <= 0)
        {
            this.gameObject.game.removeGameObject(this.gameObject);
        }
    }

}
class Explosion extends GameObject
{
    constructor(x, y, size, frames, fps)
    {
        super(x, y);
        this.addComponent(new Animation('orange', size, size, frames, fps));
        this.addComponent(new ExplosionTimer(frames.length / fps));
    }
}

export default Explosion;