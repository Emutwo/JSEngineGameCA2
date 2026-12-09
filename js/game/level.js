import Game from '../engine/game.js';
import Renderer from '../engine/renderer.js';
import GameObject from '../engine/gameobject.js';
import Player from './player.js';

class Level extends Game
{
    constructor (canvas)
    {
        super(canvas);
        this.player = new Player(100, 100);
        this.addGameObject(this.player);
        this.camera.target = this.player;

        this.platform = new GameObject(-800, 550);
        this.platform.addComponent(new Renderer("red", 200, 100));
        this.addGameObject(this.platform);
    }
}
export default Level