import Game from '../engine/game.js';
import Renderer from '../engine/renderer.js';
import GameObject from '../engine/gameobject.js';
import Player from './player.js';
import Platform from './platform.js';
import Confiner from '../engine/confiner.js';
import Physics from '../engine/physics.js';
import PlayerController from "./playercontroller.js";
import UI from '../engine/ui.js';
import Pickup, {TYPES} from './pickup.js';
import Input from '../engine/input.js';
import Explosion from './explosion.js';
import { Images } from '../engine/resources.js';

class Level extends Game {
    constructor(canvas) {
        super(canvas);
        const background = new GameObject(0,0);
        background.addComponent(new Renderer('skyblue', this.canvas.width, this.canvas.height, Images.background));
        this.addGameObject(background);
        this.player = new Player(this.canvas.width / 2, this.canvas.height / 2);
        this.lives = 3;
        this.gameOver = false;
        this.addGameObject(this.player);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, 0, this.canvas.width, this.canvas.height);
        this.score = 0;
        this.levelTime = 90;
        this.retryButton = null;
        this.buttonBounds = null;

        const hud = new GameObject(0, 0);
        this.overlayRenderer = new Renderer('rgba(0,0,0,0)', this.canvas.width, this.canvas.height);
        this.livesText = new UI('Lives: ' + '♥'.repeat(this.lives), 20, 20, '36px Arial');
        this.gameOverText = new UI('', 0, 0, 'bold 64px Arial', 'red', 'center', 'middle');
        this.scoreText = new UI('Score: ', 20, 70, '36px Arial');
        this.timerText = new UI('Time: 3:00', this.canvas.width - 20, 20, '36px Arial', 'white', 'right');
        this.finalScoreText = new UI('', 0, 0, '40px Arial', 'white', 'center', 'middle');
        this.hud = hud;
        hud.addComponent(this.overlayRenderer)
        hud.addComponent(this.timerText);
        hud.addComponent(this.scoreText);
        hud.addComponent(this.livesText);
        hud.addComponent(this.finalScoreText);
        hud.addComponent(this.gameOverText);
        this.addGameObject(hud);

        this.platforms = [];
        const gap = 150;
        const segments = 3;
        const platformHeight = this.canvas.height * 0.05;
        const floorY = this.canvas.height - platformHeight;
        this.tileWidth = platformHeight;
        const floorSegmentWidth = this.snapToTiles((this.canvas.width - gap * (segments - 1)) / segments);
        const platformWidth = this.snapToTiles(this.canvas.width * 0.15);
        const playerController = this.player.getComponent(PlayerController);
        const physics = this.player.getComponent(Physics);
        const floorGap = (this.canvas.width - floorSegmentWidth * segments) / (segments - 1);
        this.spawnTimer = 0;



        //finding the peak of the jump height using the formula: peak = jumpSpeed^2 / (2 x gravity)
        //the player object is given 1600 gravity so a jump speed of 700 produces a peak of about 153 pixels.
        //Using Math.min here ensures that the platforms are never too high for the player to reach, even as the canvas is resized
        const peak = (playerController.jumpSpeed ** 2) / (2 * physics.gravity.y);
        const stepHeight = Math.min(this.canvas.height * 0.2, peak * 0.75);
        console.log(peak, stepHeight);


        for (let i = 0; i < segments; i++) {
            this.addPlatform(i * (floorSegmentWidth + floorGap), floorY, floorSegmentWidth, platformHeight, false, Images.floorTile);
        }
        const layout = [
            {centreX: 0.33, level: 1},
            {centreX: 0.50, level: 2.1},
            {centreX: 0.66, level: 1},
            {centreX: 0.25, level: 3},
            {centreX: 0.75, level: 3},
            {centreX: 0.1, level: 4},
            {centreX: 0.9, level: 4},
            {centreX: 0.3, level: 5},
            {centreX: 0.7, level: 5},
        ]

        for (const item of layout) {
            this.addPlatform((item.centreX * this.canvas.width) - (platformWidth / 2), floorY - item.level * stepHeight,
                platformWidth, platformHeight, true, Images.platformTile);
        }

        this.canvas.addEventListener('click', (event) => this.handleClick(event))
    }

    //reduces the blurring effect making the sprites cleaner
    draw()
    {
        this.ctx.imageSmoothingEnabled = false;
        super.draw();
    }

    update() {
        if (this.gameOver)
        {
            if (this.player.getComponent(Input).isKeyDown('Enter')) this.restart();
            return;
        }

        super.update();
        this.levelTime -= this.deltaTime;
        const totalTime = Math.max(0, Math.ceil(this.levelTime));
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        this.timerText.setText('Time: ' + minutes + ':' + String(seconds).padStart(2, '0'));

        if(this.levelTime <= 0)
        {
            this.endGame("TIME'S UP!");
        }

        this.spawnTimer -= this.deltaTime;
        if (this.spawnTimer <= 0) {
            this.spawnItem()
            this.spawnTimer = 0.8;
        }

        const playerRenderer = this.player.getComponent(Renderer);
        for (const obj of this.gameObjects) {
            if (!(obj instanceof Pickup)) continue;
            const size = obj.type.size;
            if(this.gameOver) break;

            //pickup and platform collision
            if (obj.type.lands && !obj.landed) {
                for (const platform of this.platforms) {
                    const platformRenderer = platform.getComponent(Renderer);
                    const overlapsX = obj.x + size > platform.x && obj.x < platform.x + platformRenderer.width;
                    const reachedTop = obj.y + size >= platform.y;
                    const wasAbove = obj.previousBottom <= platform.y + 1;

                    if (overlapsX && reachedTop && wasAbove) {
                        obj.y = platform.y - size;
                        obj.getComponent(Physics).velocity.y = 0;
                        obj.landed = true;
                        break;
                    }
                }
                obj.previousBottom = obj.y + size;
            }

            //pickup collection
            const playerController = this.player.getComponent(PlayerController);
            const touching = this.overlaps(obj.x, obj.y, size, size,
                this.player.x, this.player.y, playerRenderer.width, playerRenderer.height);

            if (touching)
            {
                if (obj.type.deadly)
                {
                    this.loseLife();
                    this.spawnExplosion(obj);
                }
                else
                {
                    this.score += obj.type.points;
                    this.scoreText.setText('Score: ' + this.score);

                    if (obj.type.speedBoost) {
                        playerController.speed = playerController.baseSpeed * obj.type.speedBoost;
                        playerController.boostTimer = obj.type.duration;
                        playerRenderer.color = 'magenta';
                    }
                }
                this.removeGameObject(obj);
                continue;
            }

            //despawn pickups after a duration
            if (obj.landed && obj.lifetimeRemaining !== undefined)
            {
                obj.lifetimeRemaining -= this.deltaTime;
                if (obj.lifetimeRemaining <= 0)
                {
                    if(obj.type.deadly)
                    {
                        this.spawnExplosion(obj);
                    }
                    this.removeGameObject(obj);
                    continue;
                }
                else if (obj.lifetimeRemaining < 2.5)
                {
                    const pickupRenderer = obj.getComponent(Renderer);
                    const visible = Math.floor(obj.lifetimeRemaining * 6) % 2 === 0;
                    pickupRenderer.width = visible ? size : 0;
                    pickupRenderer.height = visible ? size : 0;
                }
            }


            //delete an object if it leaves the screen
            if (obj.y > this.canvas.height) {
                this.removeGameObject(obj);
            }
        }

        if (this.player.y > this.canvas.height) {
            this.loseLife();
        }
    }

    loseLife() {
        this.lives--;
        this.livesText.setText('Lives: ' + '♥'.repeat(this.lives));
        if (this.lives <= 0) {
            this.endGame('GAME OVER');
        } else {
            this.respawnPlayer();
        }
    }

    endGame(message)
    {
        if(this.gameOver) return;
        this.gameOver = true;

        this.overlayRenderer.color = 'rgba(0, 0, 0, 0.5)';
        this.overlayRenderer.width = this.canvas.width;
        this.overlayRenderer.height = this.canvas.height;

        this.gameOverText.x = this.canvas.width / 2;
        this.gameOverText.y = this.canvas.height / 2;
        this.gameOverText.setText(message);

        this.finalScoreText.x = this.canvas.width / 2;
        this.finalScoreText.y = (this.canvas.height / 2) + 70 ;
        this.finalScoreText.setText('Final Score: ' + this.score);

        const buttonWidth = 220;
        const buttonHeight = 60;
        const buttonX = this.canvas.width / 2 - buttonWidth / 2;
        const buttonY = this.canvas.height / 2 - buttonHeight / 2 + 130;
        this.buttonBounds = {x: buttonX, y: buttonY, width: buttonWidth, height: buttonHeight};

        this.retryButton = new GameObject(buttonX, buttonY);
        this.retryButton.addComponent(new Renderer('seagreen', buttonWidth, buttonHeight));
        this.retryButton.addComponent(new UI('Try Again?', buttonX + buttonWidth / 2, buttonY + buttonHeight / 2,
            'bold 32px Arial', 'white', 'center', 'middle'));
        this.addGameObject(this.retryButton);

    }

    handleClick(event)
    {
        if(!this.gameOver || !this.retryButton) return;

        const canvasBounds = this.canvas.getBoundingClientRect();
        const clickX = event.clientX - canvasBounds.left - this.canvas.clientLeft;
        const clickY = event.clientY - canvasBounds.top - this.canvas.clientTop;
        const button = this.buttonBounds;
        const clickedButton = clickX >= button.x && clickX <= button.x + button.width
                              && clickY >= button.y && clickY <= button.y + button.height;

        if(clickedButton) this.restart();
    }

    respawnPlayer()
    {
        const renderer = this.player.getComponent(Renderer);
        const x= this.canvas.width / 2 - renderer.width / 2;
        const y = this.canvas.height / 2 - renderer.height / 2;
        this.player.respawn(x, y);
    }

    restart()
    {
        //reset the game to its default state
        this.lives = 3;
        this.score = 0;
        this.levelTime = 90;
        this.spawnTimer = 0;
        this.gameOver = false;

        this.livesText.setText('Lives: ' + '♥'.repeat(this.lives));
        this.scoreText.setText('Score: 0');
        this.gameOverText.setText('');
        this.finalScoreText.setText('');
        this.overlayRenderer.color = 'rgba(0,0,0,0)';

        this.removeGameObject(this.retryButton);
        this.retryButton = null;
        for(const obj of this.gameObjects)
        {
            if(obj instanceof Pickup || obj instanceof Explosion)
            {
                this.removeGameObject(obj);
            }
        }

        const playerController = this.player.getComponent(PlayerController);
        playerController.speed = playerController.baseSpeed;
        playerController.boostTimer = 0;
        this.player.getComponent(Renderer).color = 'blue';
        this.respawnPlayer();
    }

    spawnItem()
    {
        let roll = Math.random() * TYPES.reduce((sum, t) => sum + t.weight, 0)
        let type = TYPES[0];
        for (const t of TYPES)
        {
            roll -= t.weight;
            if(roll < 0)
            {
                type = t;
                break;
            }
        }
        const x = Math.random() * (this.canvas.width - type.size);
        let p = new Pickup(x, -type.size, type);
        this.addGameObject(p);
        this.gameObjects.splice(this.gameObjects.indexOf(this.hud), 1);
        this.gameObjects.push(this.hud);
    }

    addPlatform(x, y, width, height, oneWay, image)
    {
        const platform = new Platform(x, y, width, height, oneWay, image);
        this.addGameObject(platform);
        this.platforms.push(platform);
    }

    overlaps(firstX, firstY, firstWidth, firstHeight, secondX, secondY, secondWidth, secondHeight)
    {
        const firstRight = firstX + firstWidth;
        const firstBottom = firstY + firstHeight;
        const secondRight = secondX + secondWidth;
        const secondBottom = secondY + secondHeight;
        return firstX < secondRight &&
            firstRight > secondX &&
            firstY < secondBottom &&
            firstBottom > secondY;
    }

    spawnExplosion(pickup)
    {
        const size = pickup.type.size;
        const explosionSize = size * 2;
        const explosionX = pickup.x + size / 2  - explosionSize / 2;
        const explosionY = pickup.y + size / 2 - explosionSize / 2;
        this.addGameObject(new Explosion(explosionX, explosionY, explosionSize, Images.explosion, 15));
    }

    //Round the width of tiles up to the nearest whole number of tiles
    //since the renderer draws each tile by its width, a floating point creates sliced segments
    //eg tileWidth = 32, desired platform width of 180 -> 180/32 = 5.625 which rounds to 6
    //6 * tileWidth = 192 px, which when passed back to the platforms, creates a tile with no half-segments
    snapToTiles(width)
    {
        return Math.ceil(width / this.tileWidth) * this.tileWidth;
    }
}
export default Level