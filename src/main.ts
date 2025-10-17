import { Application } from 'pixi.js';
import { GameController } from './controllers/GameController';
import { AssetManager } from './managers/AssetManager';
import { DeviceUtils } from './utils/DeviceUtils';

class Game {
    private app!: Application;
    private gameController!: GameController;

    constructor() {
        this.init();
    }

    private async init(): Promise<void> {
        const deviceUtils = DeviceUtils.getInstance();
        const dimensions = deviceUtils.getGameDimensions();
        const scale = deviceUtils.getScale();

        this.app = new Application({
            width: dimensions.width,
            height: dimensions.height,
            backgroundColor: 0x000000,
            backgroundAlpha: 0,
            resolution: window.devicePixelRatio || 1,
            autoDensity: true,
        });

        if (deviceUtils.isMobile() || deviceUtils.isTablet()) {
            this.app.stage.scale.set(scale);
        }

        const gameContainer = document.getElementById('game-container');
        if (gameContainer) {
            gameContainer.appendChild(this.app.view as HTMLCanvasElement);
            this.setupResponsiveContainer(gameContainer, deviceUtils);
        }

        await AssetManager.getInstance().loadAssets();
        this.gameController = new GameController(this.app);
        (window as any).gameController = this.gameController;
        this.gameController.start();
    }

    private setupResponsiveContainer(container: HTMLElement, deviceUtils: DeviceUtils): void {
        const deviceInfo = deviceUtils.getDeviceInfo();
        
        container.style.width = '100%';
        container.style.height = '100vh';
        container.style.display = 'flex';
        container.style.justifyContent = 'center';
        container.style.alignItems = 'center';
        container.style.overflow = 'hidden';

        if (deviceInfo.type === 'mobile') {
            container.style.touchAction = 'none';
            document.body.style.margin = '0';
            document.body.style.padding = '0';
            document.body.style.overflow = 'hidden';
        }

        window.addEventListener('resize', () => {
            const newDimensions = deviceUtils.getGameDimensions();
            const newScale = deviceUtils.getScale();
            
            this.app.renderer.resize(newDimensions.width, newDimensions.height);
            
            if (deviceUtils.isMobile() || deviceUtils.isTablet()) {
                this.app.stage.scale.set(newScale);
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Game();
});
