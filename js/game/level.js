import Game from '../engine/game.js';
import Renderer from '../engine/renderer.js';
import GameObject from '../engine/gameobject.js';
import Player from './player.js';
import Platform from './platform.js';
import Confiner from '../engine/confiner.js';

class Level extends Game
{
    constructor (canvas)
    {
        super(canvas);
        this.player = new Player(100, 100);
        this.addGameObject(this.player);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, 0, this.canvas.width, this.canvas.height);

        this.platforms = [];
        const gap = 150;
        const segments = 3;
        const platformHeight = 50;
        const floorY = this.canvas.height - platformHeight;
        const segmentWidth = (this.canvas.width - gap *(segments -1)) / segments;

        for (let i = 0; i < segments; i++)
        {
            this.addPlatform(i * (segmentWidth + gap), floorY, segmentWidth, platformHeight);
        }
        this.addPlatform(150, 750, segmentWidth/2, platformHeight);
    }

    addPlatform(x, y, width, height)
    {
        const platform = new Platform(x, y, width, height);
        this.addGameObject(platform);
        this.platforms.push(platform);
    }
}
export default Level