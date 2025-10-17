import { Sprite, DisplayObject } from 'pixi.js';
import { BaseView } from './BaseView';
import { AnimationUtils } from '../utils/AnimationUtils';
import { AssetManager } from '../managers/AssetManager';

export class IntroView extends BaseView {
    private startButton!: DisplayObject;
    private solvePuzzleImage?: Sprite;
    private onStartClick?: () => void;

    constructor() {
        super();
        this.createUI();
    }

    private createUI(): void {
        const solvePuzzleTexture = AssetManager.getInstance().getTexture('solve_puzzle_text');
        this.solvePuzzleImage = new Sprite(solvePuzzleTexture);
        this.solvePuzzleImage.anchor.set(0.5);
        this.solvePuzzleImage.x = this.gameWidth / 2;
        this.solvePuzzleImage.y = this.gameHeight / 2 - this.deviceUtils.getResponsiveSpacing(100);
        
        if (this.deviceUtils.isMobile()) {
            this.solvePuzzleImage.scale.set(0.7);
        } else if (this.deviceUtils.isTablet()) {
            this.solvePuzzleImage.scale.set(0.85);
        }
        
        this.addChild(this.solvePuzzleImage);

        const playButtonTexture = AssetManager.getInstance().getTexture('start_button');
        this.startButton = new Sprite(playButtonTexture);
        (this.startButton as Sprite).anchor.set(0.5);
        this.startButton.x = this.gameWidth / 2;
        
        if (this.deviceUtils.isMobile()) {
            this.startButton.y = this.gameHeight / 2 + this.deviceUtils.getResponsiveSpacing(50);
            (this.startButton as Sprite).scale.set(0.8);
        } else if (this.deviceUtils.isTablet()) {
            this.startButton.y = this.gameHeight / 2 + this.deviceUtils.getResponsiveSpacing(50);
            (this.startButton as Sprite).scale.set(0.9);
        } else {
            this.startButton.y = this.gameHeight / 2 + 150;
        }
        this.startButton.eventMode = 'static';
        this.startButton.cursor = 'pointer';
        this.addChild(this.startButton);

        this.startButton.on('pointerdown', () => {
            AnimationUtils.bounce(this.startButton, 0.3);
            
            if (this.onStartClick) {
                this.onStartClick();
            }
        });

        this.animateButton();
    }

    private animateButton(): void {
        AnimationUtils.gentlePulse(this.startButton, 1.05, 3.0);
    }

    public setOnStartClick(callback: () => void): void {
        this.onStartClick = callback;
    }

    public show(): void {
        this.visible = true;
        AnimationUtils.fadeIn(this, 0.8);
        // Без выезда текста и увеличения кнопки
    }

    public hide(): void {
        AnimationUtils.fadeOut(this, 0.5);
    }

    public update(_deltaTime: number): void {
    }
}
