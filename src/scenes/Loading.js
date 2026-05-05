import Phaser from 'phaser'
// This file Loading is used to preload all the assets needed for the game

export default class Loading extends Phaser.Scene {
    constructor () {
        super('Loading')
    }

    preload(){

        this.load.image('background', './graphics/ScrollingBackgroundSprite.png')

        this.load.spritesheet('sonic', './graphics/sonicrunning.png',
            {frameWidth: 77, frameHeight: 82}
        )

        this.load.spritesheet('sonicSimple', './graphics/sonic.png', {
            frameWidth: 32, frameHeight: 44
        })

    }

    create(){

        // We need more animations for Sonic
        // Either through flipping Sonic horizontally to get him moving to the left or right or finding them in the deconstructed Christain Whitehead Game I want to find them

        // These animations are using Sonic 3 Sprites that don't have the jump

        this.anims.create({
            key: 'idle',
            frames: [{key: 'sonic', start: 0}],
            frameRate: 2
        })

        this.anims.create({
            key: 'waiting',
            frames: this.anims.generateFrameNumbers('sonic', {start: 3, end: 4}),
            frameRate: 2,
            repeat: -1
        })

        this.anims.create({
            key: 'slowRun',
            frames: this.anims.generateFrameNumbers('sonic', {start: 9, end: 16}),
            frameRate: 10,
            repeat: -1
        })

        this.anims.create({
            key: 'fastRun',
            frames: this.anims.generateFrameNumbers('sonic', {start: 18, end: 21}),
            frameRate: 10,
            repeat: -1
        })


        // Using SimpleSonic Sprites

        this.anims.create({
            key: 'simpleSonicRunning',
            frames: this.anims.generateFrameNumbers('sonicSimple', {start: 0, end: 7}),
            frameRate: 20,
            repeat: -1
        })

        this.anims.create({
            key: 'simpleSonicJump',
            frames: this.anims.generateFrameNames('sonicSimple', {start: 8, end: 15}),
            frameRate: 60,
            repeat: -1
        })


        // This function call is very IMPORTANT
        // This is what's needed to move from this Loading scene to the Game Scene
        // This used in other scenes can be used for the Menu, GameOver and UI Scenes
        this.scene.start('Game')
    }
}