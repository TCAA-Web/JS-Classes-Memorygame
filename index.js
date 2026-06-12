// Create an array with all images
const allImages = [
    './images/fitness-aerobics.jpg', 
    './images/fitness-yoga.jpg',
    './images/fitness-weigths.jpg',
    './images/fitness-bouldering.jpg',
    './images/fitness-aerobics.jpg', 
    './images/fitness-yoga.jpg',
    './images/fitness-weigths.jpg',
    './images/fitness-bouldering.jpg',
]
// Load all DOM elements
const imageContainer = document.querySelector('#image-container');
const scoreDisplay = document.querySelector('#score-display');
const turnDisplay = document.querySelector('#turn-display');
const newRoundButton = document.querySelector('#new-round-button');

import { gameController } from './js/gameController.js';
const game = new gameController(allImages, scoreDisplay, turnDisplay, imageContainer);

newRoundButton.addEventListener('click', () => {
    game.newRound();
    game.updateDisplay();
});