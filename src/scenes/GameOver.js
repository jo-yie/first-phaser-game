export class GameOver extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOver' });
    }

    create(data) {
        // transparent overlay
        this.cameras.main.setBackgroundColor('rgba(0, 0, 0, 0.5)');

        const centerX = this.cameras.main.width / 2;
        const centerY = this.cameras.main.height / 2;

        this.add.text(centerX, centerY - 60, 'GAME OVER', {
            fontSize: '64px',
            fill: '#FFF'
        }).setOrigin(0.5);

        this.add.text(centerX, centerY - 10, `Score: ${data.score}`, {
            fontSize: '32px',
            fill: '#FFF'
        }).setOrigin(0.5);

        const btn = this.add.text(centerX, centerY + 60, 'Restart', {
            fontSize: '32px',
            fill: '#fff',
            backgroundColor: '#000',
            padding: { left: 16, right: 16, top: 8, bottom: 8 }
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

        btn.on('pointerdown', () => {
            this.scene.stop();          // remove GameOver scene
            this.scene.stop('Game');    // stop old Game scene
            this.scene.start('Game');   // restart a fresh Game
        });
    }
}
