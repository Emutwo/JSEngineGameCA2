// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  goldCoin: [new Image(), new Image(), new Image(), new Image(), new Image()]
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: './resources/audio/jump.mp3', // The file path of the jump sound.
  collect: './resources/audio/collect.mp3', // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/Santa.png'; // Update the image path

Images.goldCoin[0].src = './resources/images/collectible/gold_coin1.png';
Images.goldCoin[1].src = './resources/images/collectible/gold_coin2.png';
Images.goldCoin[2].src = './resources/images/collectible/gold_coin3.png';
Images.goldCoin[3].src = './resources/images/collectible/gold_coin4.png';
Images.goldCoin[4].src = './resources/images/collectible/gold_coin5.png';

// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/enemy.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/star.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
