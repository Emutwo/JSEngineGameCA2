import Game from '../engine/game.js';
import Renderer from '../engine/renderer.js';
import GameObject from '../engine/gameobject.js';
import Player from './player.js';
import Platform from './platform.js';

class Level extends Game
{
    constructor (canvas)
    {
        super(canvas);
        this.player = new Player(100, 100);
        this.addGameObject(this.player);
        this.camera.target = this.player;

        this.platforms = [];
        this.addPlatform(0, 550, 600, 100);
        this.addPlatform(750, 550, 600, 100);
        this.addPlatform(1500, 550, 600, 100);
    }

    addPlatform(x, y, width, height)
    {
        const platform = new Platform(x, y, width, height);
        this.addGameObject(platform);
        this.platforms.push(platform);
    }
}
export default Level