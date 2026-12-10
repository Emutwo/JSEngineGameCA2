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
        const platformHeight = this.canvas.height * 0.05;
        const floorY = this.canvas.height - platformHeight;
        const floorSegmentWidth = (this.canvas.width - gap *(segments -1)) / segments;
        const platformWidth = this.canvas.width * 0.15;
        const stepHeight = this.canvas.height * 0.2;

        for (let i = 0; i < segments; i++)
        {
            this.addPlatform(i * (floorSegmentWidth + gap), floorY, floorSegmentWidth, platformHeight);
        }
        const layout = [
            {centreX: 0.25, level: 1},
            {centreX: 0.50, level: 2},
            {centreX: 0.75, level: 1}
        ]

        for (const item of layout)
        {
            this.addPlatform((item.centreX * this.canvas.width) - (platformWidth / 2), floorY - item.level * stepHeight,
                platformWidth, platformHeight);
        }
    }

    addPlatform(x, y, width, height)
    {
        const platform = new Platform(x, y, width, height);
        this.addGameObject(platform);
        this.platforms.push(platform);
    }
}
export default Level