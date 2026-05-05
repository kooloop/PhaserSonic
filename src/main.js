import Phaser from 'phaser'
import Game from './scenes/Game'
import Loading from './scenes/Loading'

// Variable Declaration
var WIDTH = 1600
var HEIGHT = 900

const config = {

    // Setting up Render Type, width and height for our canvas
    type: Phaser.AUTO,
    width: WIDTH,
    heigth: HEIGHT,

    // This calls into the div value in the index.html to display what we make in main.js
    parent: "game",

    // We need to set the scale of our Game Window I'm not sure exactly what the options are or what they do
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    physics: {
        default: 'arcade',
        arcade: {
            gravity: {y:300},
            debug: true
        }
    },

    // The scene houses the main functions we create to run logic for game code
    // scene: {
    //     preload: preload,
    //     create: create,
    //     update: update,
    // }
    
    // This is the new modular way we add scenes for our game
    // We imported Game from the file in scenes and it creates a Game object that has the create() and update() functions
    scene: [Loading, Game]
}

// new Phaser.Game(config) uses the config we created to actually start the game obj and stores it in var game
var game = new Phaser.Game(config)