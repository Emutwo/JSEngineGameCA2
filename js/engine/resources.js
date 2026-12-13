// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  playerIdle: [new Image(), new Image(), new Image()],
  playerRun: [new Image(), new Image(), new Image(), new Image(), new Image(), new Image(), new Image(), new Image(), new Image(),
  new Image(), new Image(), new Image(), new Image(), new Image(), new Image(), new Image()],
  floorTile: new Image(),
  platformTile: new Image(),
  background: new Image(),
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  goldCoin: [new Image(), new Image(), new Image(), new Image(), new Image()],
  redCoin: [new Image(), new Image(), new Image(), new Image(), new Image()],
  blueGem: [new Image(), new Image(), new Image(), new Image()],
  redGem: [new Image(), new Image(), new Image(), new Image()],
  bomb: new Image(),
  explosion: [new Image(), new Image(), new Image(), new Image(), new Image(), new Image(), new Image(), new Image()],
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: './resources/audio/jump.mp3', // The file path of the jump sound.
  collect: './resources/audio/collect.mp3', // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.playerIdle[0].src = './resources/images/player/knight_idle1.png';
Images.playerIdle[1].src = './resources/images/player/knight_idle2.png';
Images.playerIdle[2].src = './resources/images/player/knight_idle3.png';

Images.playerRun[0].src = './resources/images/player/knight_run1.png';
Images.playerRun[1].src = './resources/images/player/knight_run2.png';
Images.playerRun[2].src = './resources/images/player/knight_run3.png';
Images.playerRun[3].src = './resources/images/player/knight_run4.png';
Images.playerRun[4].src = './resources/images/player/knight_run5.png';
Images.playerRun[5].src = './resources/images/player/knight_run6.png';
Images.playerRun[6].src = './resources/images/player/knight_run7.png';
Images.playerRun[7].src = './resources/images/player/knight_run8.png';
Images.playerRun[8].src = './resources/images/player/knight_run9.png';
Images.playerRun[9].src = './resources/images/player/knight_run10.png';
Images.playerRun[10].src = './resources/images/player/knight_run11.png';
Images.playerRun[11].src = './resources/images/player/knight_run12.png';
Images.playerRun[12].src = './resources/images/player/knight_run13.png';
Images.playerRun[13].src = './resources/images/player/knight_run14.png';
Images.playerRun[14].src = './resources/images/player/knight_run15.png';
Images.playerRun[15].src = './resources/images/player/knight_run16.png';

Images.goldCoin[0].src = './resources/images/collectible/gold_coin1.png';
Images.goldCoin[1].src = './resources/images/collectible/gold_coin2.png';
Images.goldCoin[2].src = './resources/images/collectible/gold_coin3.png';
Images.goldCoin[3].src = './resources/images/collectible/gold_coin4.png';
Images.goldCoin[4].src = './resources/images/collectible/gold_coin5.png';

Images.redCoin[0].src = './resources/images/collectible/red_coin1.png';
Images.redCoin[1].src = './resources/images/collectible/red_coin2.png';
Images.redCoin[2].src = './resources/images/collectible/red_coin3.png';
Images.redCoin[3].src = './resources/images/collectible/red_coin4.png';
Images.redCoin[4].src = './resources/images/collectible/red_coin5.png';

Images.blueGem[0].src = './resources/images/collectible/blue_gem1.png';
Images.blueGem[1].src = './resources/images/collectible/blue_gem2.png';
Images.blueGem[2].src = './resources/images/collectible/blue_gem3.png';
Images.blueGem[3].src = './resources/images/collectible/blue_gem4.png';

Images.redGem[0].src = './resources/images/collectible/red_gem1.png';
Images.redGem[1].src = './resources/images/collectible/red_gem2.png';
Images.redGem[2].src = './resources/images/collectible/red_gem3.png';
Images.redGem[3].src = './resources/images/collectible/red_gem4.png';

Images.bomb.src = './resources/images/collectible/bomb.png';

Images.explosion[0].src = './resources/images/collectible/explosion/explosion1.png';
Images.explosion[1].src = './resources/images/collectible/explosion/explosion2.png';
Images.explosion[2].src = './resources/images/collectible/explosion/explosion3.png';
Images.explosion[3].src = './resources/images/collectible/explosion/explosion4.png';
Images.explosion[4].src = './resources/images/collectible/explosion/explosion5.png';
Images.explosion[5].src = './resources/images/collectible/explosion/explosion6.png';
Images.explosion[6].src = './resources/images/collectible/explosion/explosion7.png';
Images.explosion[7].src = './resources/images/collectible/explosion/explosion8.png';

Images.floorTile.src = './resources/images/terrain/platform_grass.png';
Images.platformTile.src = './resources/images/terrain/platform_grass.png';
Images.background.src = './resources/images/background/bg_nature.png';



// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/enemy.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/star.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
