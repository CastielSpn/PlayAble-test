import { Application } from 'pixi.js';
import { GameModel } from '../models/GameModel';
import { IntroView } from '../views/IntroView';
import { GameView } from '../views/GameView';
import { PackshotView } from '../views/PackshotView';
import { BaseView } from '../views/BaseView';

export class GameController {
    private app: Application;
    private model: GameModel;
    private views: Map<string, BaseView> = new Map();
    private currentView: BaseView | null = null;
    private gameLoop: number | null = null;

    constructor(app: Application) {
        this.app = app;
        this.model = new GameModel();
        this.initializeViews();
    }

    private initializeViews(): void {
        const introView = new IntroView();
        const gameView = new GameView(this.app);
        const packshotView = new PackshotView();
        introView.setOnStartClick(() => this.startGame());
        gameView.setOnPieceClick((pieceId) => this.handlePieceClick(pieceId));
        
        (gameView as any).model = this.model;
        this.app.stage.addChild(introView);
        this.app.stage.addChild(gameView);
        this.app.stage.addChild(packshotView);

        this.views.set('intro', introView);
        this.views.set('game', gameView);
        this.views.set('packshot', packshotView);

        this.views.forEach(view => {
            view.visible = false;
        });
    }

    public start(): void {
        this.showView('intro');
        this.startGameLoop();
    }

    private startGame(): void {
        this.model.setCurrentScene('game');
        this.showView('game');
        
        const gameView = this.views.get('game') as GameView;
        const state = this.model.getState();
        gameView.createPuzzlePieces(state.puzzlePieces);
        
        const firstPieceInTray = state.puzzlePieces.find(piece => !piece.isPlaced);
        if (firstPieceInTray) {
            gameView.showTutorialHand(firstPieceInTray.correctX, firstPieceInTray.correctY);
        }
    }

    private handlePieceClick(pieceId: number): void {
        const piece = this.model.getPuzzlePiece(pieceId);
        if (!piece || piece.isPlaced) return;

        this.model.hideTutorialHand();

        const gameView = this.views.get('game') as GameView;
        const pieceSprite = (gameView as any).puzzlePieces.get(pieceId);
        
        if (pieceSprite) {
            const x = pieceSprite.x;
            const y = pieceSprite.y;
            
            const isPlaced = this.model.placePuzzlePiece(pieceId, x, y);
            gameView.updatePuzzlePiece(pieceId, x, y, isPlaced);
            
            if (this.model.isGameComplete()) {
                setTimeout(() => {
                    this.showView('packshot');
                }, 1000);
            }
        }
    }


    private showView(viewName: string): void {
        if (this.currentView) {
            this.currentView.hide();
        }

        const newView = this.views.get(viewName);
        if (newView) {
            this.currentView = newView;
            newView.show();
        }
    }

    private startGameLoop(): void {
        const gameLoop = (deltaTime: number) => {
            if (this.currentView) {
                this.currentView.update(deltaTime);
            }
            
            this.model.update(deltaTime);
            
            this.gameLoop = requestAnimationFrame(gameLoop);
        };
        
        this.gameLoop = requestAnimationFrame(gameLoop);
    }


    public destroy(): void {
        if (this.gameLoop) {
            cancelAnimationFrame(this.gameLoop);
        }
        
        this.views.forEach(view => {
            view.destroy();
        });
    }
}
