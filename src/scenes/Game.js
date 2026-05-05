import Phaser from 'phaser'
import { VirtualJoystick } from 'phaser-virtual-joystick'

// For clean code sake we are creating a separate folder that holds scenes that controls each action of the game
// We need to export this class Game to be used in the scene attribute in Main.js like scene: [Game]
// We will be adding more scenes into that list later
// export default class NameOfClass extends Phaser.Scene {}
export default class Game extends Phaser.Scene {
    
    // We need to create the constructor() with the super keyword to create the class with name Game to be used in the main.js file
    constructor () {
        super('Game')
    }

    

    create() {

        // This gets the center coordinates of the screen
        const center = {x: this.scale.width/2, y: this.scale.height/2}
        // this.cameras.main calls the main camera that the view of the game is being shown through
        // you can then get the height and width which I am using to fit the image into the screen
        const camera = {cameraWidth: this.cameras.main.width, cameraHeight: this.cameras.main.height}

        // this.add.text(center.x, center.y, "Sup Baby", {
        //     fontSize: 32, resolution: 1
        // })

        // Using the sonic endless runner I wanted to make a infinite moving background so I used this.add.tileSprite()
        // There was something about the .setScale needing to be set to the power of 2 but I don't remember
        // I set the Alpha a little lower so it's not so hard on the players eyes
        // I don't know the difference between .setOrigin(0,0) and .setOrigin(0)
        // Finally I needed it to fit the size of the screen so I used .setDisplaySize() using the this.cameras.main.width and height to fit into the screen
        this.background = this.add.tileSprite(0, 0, 0, 0, 'background')
        this.background.setScale(2)
        this.background.setAlpha(0.8)
        this.background.setOrigin(0)
        this.background.setDisplaySize(camera.cameraWidth, camera.cameraHeight)

        this.floor = this.physics.add.staticGroup()
        this.floor.create(center.x, 660, 0, 0 , true).setDisplaySize(1600, 0).refreshBody()

        // This creates the sprite for the character and adds him to the middle of the screen at a certain Y position
        // It also plays his idle animation
        this.player = this.physics.add.sprite(center.x, 620, 'sonicSimple')
        this.player.setScale(2)
        this.player.setCollideWorldBounds(true)
        this.player.setGravityY(100)

        this.physics.add.collider(this.player, this.floor)

        // This code below was created to test clicking the screen to increase speed
        // If it's set up like this then when I click the screen it starts the animation and everytime I click it agian it restarts the animation
        // It's not exactly what I want which is to increase the speed the faster I tap the screen

        // NEEDED to be able to move and jump at the same time
        this.input.addPointer(1)

        // This code is from a joystick I downloaded online and the setup is exactly how he set it up
        this.joystick = new VirtualJoystick({
            scene: this,
        })

        this.add.existing(this.joystick)

        this.joystick.on('move', (data) => {
            // Inside here I need to check if data.x is - or +
            // Sonic will change his animation going to the left or to the right depending on the value
            if (this.player.body.touching.down){
                this.player.anims.play('simpleSonicRunning', true)
            }
            
            if (data.x < 0) {
                // Plays left walking animation
                // Change jumpState to left and idleState to left
                this.player.setFlipX(true)
            }
            else if (data.x > 0){
                // Plays right walking animation
                // Change jumpState to right and idleState to right
                this.player.setFlipX(false)
            }
            else {
                // Plays idle standing animation based on if idleState is left or right
            }

            this.player.setVelocityX(data.x * 250)
        })

        this.joystick.on('release', () =>{
            this.player.setVelocity(0)
        })

        this.button = this.add.circle(1400, 600, 80).setStrokeStyle(2, 0xff0000)
            .setInteractive().on('pointerdown', () => {
                if (this.player.body.touching.down){
                    this.player.setVelocityY(-400)
                }
                this.player.anims.play('simpleSonicJump', true)
                
            })

    }

    // If we did not include delta into the calculation then the movement would change depending on how fast your computer can process each frame
    // The delta is the time since the last frame and that value is multiplied in our calculation so if it took longer (shit computer) then it's a bigger value
    // and if it was short it's a smaller value it doesn't need to catch up
    
    // update(_, delta)
    // _ means we are ignoring this first parameter and this one is time we don't need it rn
    update(time, delta) {

        this.background.tilePositionX += 0.08 * delta

        this.joystick?.update()
    }

}