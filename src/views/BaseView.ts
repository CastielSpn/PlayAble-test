import { Container, Graphics, Text, TextStyle, Sprite } from 'pixi.js';
import { AssetManager } from '../managers/AssetManager';
import { DeviceUtils } from '../utils/DeviceUtils';

export abstract class BaseView extends Container {
    protected gameWidth: number;
    protected gameHeight: number;
    protected deviceUtils: DeviceUtils;

    constructor(width: number = 1920, height: number = 1080) {
        super();
        this.deviceUtils = DeviceUtils.getInstance();
        this.gameWidth = width;
        this.gameHeight = height;
        this.createBackground();
    }

    private createBackground(): void {
        const backgroundTexture = AssetManager.getInstance().getTexture('game_background');
        const background = new Sprite(backgroundTexture);
        background.width = this.gameWidth;
        background.height = this.gameHeight;
        this.addChildAt(background, 0);
    }

    protected createText(text: string, x: number, y: number, style?: Partial<TextStyle>): Text {
        const textObject = new Text(text, {
            fontFamily: 'Arial',
            fontSize: this.deviceUtils.getResponsiveFontSize(48),
            fill: 0xFFFFFF,
            align: 'center',
            ...style
        });
        
        textObject.x = x;
        textObject.y = y;
        textObject.anchor.set(0.5);
        
        return textObject;
    }

    protected createButton(x: number, y: number, width: number, height: number, color: number = 0x4CAF50): Graphics {
        const button = new Graphics();
        button.beginFill(color);
        button.drawRect(0, 0, width, height);
        button.endFill();
        button.x = x - width / 2;
        button.y = y - height / 2;
        
        button.eventMode = 'static';
        button.cursor = 'pointer';
        
        return button;
    }

    public abstract show(): void;
    public abstract hide(): void;
    public abstract update(deltaTime: number): void;
}
