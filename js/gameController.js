export class gameController{
    // Constructor to instantiate all default values
    constructor(allImages, scoreDisplay, turnDisplay, imageContainer) {
        this.allImages = allImages;
        this.scoreDisplay = scoreDisplay;
        this.turnDisplay = turnDisplay;
        this.imageContainer = imageContainer;
        this.score = 0;
        this.turn = 0;
        this.isGameOver = false;
        this.lastImage = null;
        console.log('Game Controller Initialized');
    }

    // Method to update the display
   updateDisplay() {
    this.scoreDisplay.textContent = `Score: ${this.score}`;
    this.turnDisplay.textContent = `Turn: ${this.turn}`;
    }

    // Method to randomize images
    randomizeImages() {
        this.allImages = this.allImages.sort((a,b) => {return ( a ? Math.random() * 10 < Math.random() * 10 : b)})
    }

    // Randomizes and loads all the images 
    // Attaches an event listener to each image that flips the card 
    // updates the display
    loadImages() {
        this.randomizeImages()
        this.allImages.forEach((image, index) => {
            const imgElement = document.createElement('img');
            imgElement.src = image;
            imgElement.id = `image-${index}`;
            imgElement.classList.add('regularCard');
            const onCardClick = () => {
                this.flipCard(imgElement);
                this.updateDisplay();
            };
            imgElement._onCardClick = onCardClick;
            imgElement.addEventListener('click', onCardClick);
            this.imageContainer.appendChild(imgElement);
    });
    }

    // Flip a card, add one to turn counter
    // If turn counter is two, then comapare the cards
    flipCard(image) {
     this.turn++;
        image.classList.toggle('flippedCard')
        
        if (this.turn === 2) {
            this.compareCards(this.lastImage, image);
        } else {
            this.lastImage = image;
        }
    }
    // Creates a new game round resetting previous values
    newRound() {
        this.imageContainer.replaceChildren();
        this.turn = 0;
        this.lastImage = null;
        this.loadImages();
    }

    // Compares the two flipped cards
    // if match = scores point, else flips them back and resets
    compareCards(image1, image2) {
        console.log('Comparing Cards:', image1, image2);
        this.imageContainer.style = 'pointer-events: none';
        this.turn = 0;
        
        if (image1.src === image2.src && image1.id !== image2.id) {
            this.score++;
            console.log('Match Found! Score:', this.score);
            image1.removeEventListener('click', image1._onCardClick);
            image2.removeEventListener('click', image2._onCardClick);
            setTimeout(() => {
                    this.imageContainer.style = 'pointer-events: auto';
            },2000)
        } 
        
        else {
            setTimeout(() => { 
                image1.classList.remove('flippedCard');
                image2.classList.remove('flippedCard');
                this.imageContainer.style = 'pointer-events: auto';
            },2000)
            console.log('No Match. Try Again.');
        }
    }

}