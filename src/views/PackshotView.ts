import { Container, Graphics, Sprite, Text } from 'pixi.js';
import { BaseView } from './BaseView';
import { AssetManager } from '../managers/AssetManager';
import { AnimationUtils } from '../utils/AnimationUtils';

export class PackshotView extends BaseView {
    private playButton!: Sprite;
    private titleText!: Text;
    private puzzleImage!: Container;
    private pictureChange!: Sprite;
    private particles: Graphics[] = [];

    constructor() {
        super();
        this.createUI();
        this.createParticles();
    }

    private createUI(): void {
        const assetManager = AssetManager.getInstance();

        const pictureChangeTexture = assetManager.getTexture('picture_change');
        this.pictureChange = new Sprite(pictureChangeTexture);
        this.pictureChange.anchor.set(0.5);
        this.pictureChange.x = this.gameWidth / 2;
        this.pictureChange.y = this.gameHeight / 2;
        
        if (this.deviceUtils.isMobile()) {
            this.pictureChange.scale.set(0.8);
        } else if (this.deviceUtils.isTablet()) {
            this.pictureChange.scale.set(1.0);
        } else {
            this.pictureChange.scale.set(1.2);
        }
        
        this.addChild(this.pictureChange);

        const pictureFrameTexture = assetManager.getTexture('puzzle_frame');
        const pictureFrame = new Sprite(pictureFrameTexture);
        pictureFrame.anchor.set(0.5);
        pictureFrame.x = this.pictureChange.x;
        pictureFrame.y = this.pictureChange.y;
        
        if (this.deviceUtils.isMobile()) {
            pictureFrame.scale.set(0.6);
        } else if (this.deviceUtils.isTablet()) {
            pictureFrame.scale.set(0.7);
        } else {
            pictureFrame.scale.set(1.0);
        }
        
        this.addChild(pictureFrame);
        this.setChildIndex(pictureFrame, this.children.length - 1);

        this.puzzleImage = new Container();
        this.puzzleImage.x = this.gameWidth / 2;
        this.puzzleImage.y = this.gameHeight / 2;
        this.puzzleImage.scale.set(1.5);
        this.puzzleImage.visible = false;
        this.addChild(this.puzzleImage);

        const puzzleBackground = new Graphics();
        puzzleBackground.beginFill(0x333333);
        puzzleBackground.lineStyle(4, 0x666666);
        puzzleBackground.drawRect(-300, -300, 600, 600);
        puzzleBackground.endFill();
        this.puzzleImage.addChild(puzzleBackground);

        this.titleText = this.createText('Puzzle Complete!', this.gameWidth / 2, 100, {
            fontSize: 64,
            fill: 0x4CAF50,
            fontWeight: 'bold'
        });
        this.addChild(this.titleText);

        const playButtonTexture = assetManager.getTexture('play_button');
        this.playButton = new Sprite(playButtonTexture);
        this.playButton.x = this.gameWidth - 200;
        this.playButton.y = this.gameHeight - 150;
        this.playButton.anchor.set(0.5);
        this.playButton.eventMode = 'static';
        this.playButton.cursor = 'pointer';
        this.addChild(this.playButton);

        this.playButton.on('pointerdown', () => {
            window.open('https://play.google.com/store/apps/details?id=com.bandagames.mpuzzle.gp&hl=ru');
        });

        this.animatePlayButton();
    }

    private createParticles(): void {
        for (let i = 0; i < 20; i++) {
            const particle = new Graphics();
            particle.beginFill(0xFFFF00);
            particle.drawCircle(0, 0, 3);
            particle.endFill();
            particle.x = Math.random() * this.gameWidth;
            particle.y = Math.random() * this.gameHeight;
            particle.alpha = Math.random() * 0.8 + 0.2;
            
            this.particles.push(particle);
            this.addChild(particle);
        }
    }

    private animatePlayButton(): void {
        AnimationUtils.pulse(this.playButton, 1.2, 1.2);
    }

    private animateParticles(): void {
        this.particles.forEach(particle => {
            particle.x += (Math.random() - 0.5) * 2;
            particle.y += (Math.random() - 0.5) * 2;
            
            particle.rotation += 0.02;
            
            particle.alpha = 0.3 + Math.sin(Date.now() * 0.005 + particle.x * 0.01) * 0.3;
            
            if (particle.x < 0) particle.x = this.gameWidth;
            if (particle.x > this.gameWidth) particle.x = 0;
            if (particle.y < 0) particle.y = this.gameHeight;
            if (particle.y > this.gameHeight) particle.y = 0;
        });
    }


    public show(): void {
        this.visible = true;
        AnimationUtils.fadeIn(this, 1.0);
        
        if (this.pictureChange) {
            AnimationUtils.scaleIn(this.pictureChange, 1.2);
        }
        
        AnimationUtils.bounce(this.titleText, 0.8);
        AnimationUtils.slideInFromRight(this.playButton, 1.0);
    }

    public hide(): void {
        AnimationUtils.fadeOut(this, 0.5);
    }

    public update(_deltaTime: number): void {
        this.animateParticles();
    }
}
