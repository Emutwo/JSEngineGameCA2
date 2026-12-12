import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import Animation from "../engine/Animation.js"
import { Images } from "../engine/resources.js";

export const TYPES = [
    {name: "goldCoin", points: 10, weight: 50, color: "gold", size: 32, speed: 220, lands: true, lifetime: 10, frames: Images.goldCoin, fps: 10},
    {name: "redCoin", points: 25, weight: 25, color: "cyan", size: 32, speed: 280, lands: true, lifetime: 7.5, frames: Images.redCoin, fps: 10},
    {name: "gem", points: 50, weight: 10, color: "orange", size: 32, speed: 360, lands: true, lifetime: 5, frames: Images.blueGem, fps : 8},
    {name: "redGem", points: 100, weight : 5, color: "pink", size: 32, speed: 360, lands: true, lifetime: 5, frames: Images.redGem, fps: 8},
    {name: "bomb", points: 0, weight: 15, color: "red", size: 36, speed: 260, lands: true, deadly: true, lifetime: 10, image: Images.bomb},
    {name: "speedUp", points: 0, weight: 5, color: "magenta", size: 26, speed: 300, lands: true, speedBoost: 1.5, duration: 10, lifetime: 7.5},
]
class Pickup extends GameObject
{
    constructor(x, y, type)
    {
        super(x, y);
        this.type = type;
        this.landed = false;
        this.previousBottom = y + type.size;
        this.lifetimeRemaining = type.lifetime;

        if(type.frames)
        {
            this.addComponent(new Animation(type.color, type.size, type.size, type.frames, type.fps));
        }
        else
        {
            this.addComponent(new Renderer(type.color, type.size, type.size, type.image));
        }
        this.addComponent(new Physics({x:0, y: type.speed}, {x:0,y:0}, {x:0,y:0}));
    }
}
export default Pickup;