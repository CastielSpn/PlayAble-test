import { GameState, PuzzlePiece, GameConfig } from '../types/GameTypes';

export class GameModel {
    private state: GameState;
    private config: GameConfig;

    constructor() {
        this.config = {
            puzzlePieces: 12, // 12 кусочков для заполнения (4x4 - 4 пустых = 12)
            puzzleImage: 'puzzle_piece',
            logoTexture: 'logo',
            playButtonTexture: 'play_button',
            handTexture: 'tutorial_hand',
            gameLink: 'https://example.com/game'
        };

        this.state = {
            currentScene: 'intro',
            puzzlePieces: [],
            placedPieces: 0,
            totalPieces: 4,
            isComplete: false,
            tutorialHandVisible: true,
            tutorialTargetPiece: 0
        };

        this.initializePuzzlePieces();
    }

        private initializePuzzlePieces(): void {
            this.state.puzzlePieces = [];
            
            // Только 4 кусочка в лотке - остальные скрыты
            // Сетка находится на x=970, y=80 (desktop)
            // Размер сетки 600x600, пазлы 140x140
            
            const piecePositions = [
                { id: 1, x: 70, y: 530, correctX: 1020, correctY: 150, isInTray: true },     // ← измените эти координаты
                { id: 8, x: 300, y: 525, correctX: 1700, correctY: 350, isInTray: true },   // ← измените эти координаты
                { id: 11, x: 530, y: 525, correctX: 1475, correctY: 580, isInTray: true },  // ← измените эти координаты
                { id: 13, x: 780, y: 525, correctX: 1050, correctY: 805, isInTray: true }   // ← измените эти координаты
            ];
            
            piecePositions.forEach(pos => {
                
                const piece: PuzzlePiece = {
                    id: pos.id,
                    x: pos.x,
                    y: pos.y,
                    width: 140,
                    height: 140,
                    correctX: pos.correctX,
                    correctY: pos.correctY,
                    isPlaced: false, // Все кусочки в лотке
                    isDragging: false,
                    texture: `puzzle_piece_${pos.id - 1}`
                };
                
                this.state.puzzlePieces.push(piece);
            });
            
            // Обновляем конфигурацию
            this.config.puzzlePieces = 4; // Только 4 кусочка
            this.state.totalPieces = 4;
            this.state.placedPieces = 0; // Никто не собран
        }

    public getState(): GameState {
        return { ...this.state };
    }

    public getConfig(): GameConfig {
        return { ...this.config };
    }

    public setCurrentScene(scene: 'intro' | 'game' | 'packshot'): void {
        this.state.currentScene = scene;
    }

    public getPuzzlePiece(id: number): PuzzlePiece | undefined {
        return this.state.puzzlePieces.find(piece => piece.id === id);
    }

    public updatePuzzlePiece(id: number, updates: Partial<PuzzlePiece>): void {
        const piece = this.state.puzzlePieces.find(p => p.id === id);
        if (piece) {
            Object.assign(piece, updates);
        }
    }

    public placePuzzlePiece(id: number, x: number, y: number): boolean {
        const piece = this.getPuzzlePiece(id);
        if (!piece) return false;

        // Проверяем, находится ли кусочек в правильной позиции
        const tolerance = 200;
        const isCorrectPosition = 
            Math.abs(x - piece.correctX) < tolerance && 
            Math.abs(y - piece.correctY) < tolerance;

        if (isCorrectPosition) {
            piece.isPlaced = true;
            piece.x = piece.correctX;
            piece.y = piece.correctY;
            this.state.placedPieces++;
            
            // Показываем следующий пазл в лотке
            this.showNextPieceInTray();
            
            // Проверяем, завершена ли игра
            if (this.state.placedPieces === this.state.totalPieces) {
                this.state.isComplete = true;
                this.state.isComplete = true;
                this.state.currentScene = 'packshot';
            }
            
            return true;
        }
        
        return false;
    }

    public hideTutorialHand(): void {
        this.state.tutorialHandVisible = false;
    }

    public isGameComplete(): boolean {
        return this.state.isComplete;
    }

    public update(_deltaTime: number): void {
        if (this.state.currentScene === 'game') {
            const allPlaced = this.state.puzzlePieces.every(piece => piece.isPlaced);
            if (allPlaced && !this.state.isComplete) {
                this.state.isComplete = true;
                this.state.currentScene = 'packshot';
            }
        }
    }

    public resetGame(): void {
        this.state.placedPieces = 0;
        this.state.isComplete = false;
        this.state.tutorialHandVisible = true;
        this.state.tutorialTargetPiece = 0;
        this.initializePuzzlePieces();
    }

    public refreshPuzzlePieces(): void {
        this.initializePuzzlePieces();
    }

    private showNextPieceInTray(): void {
        const nextPiece = this.state.puzzlePieces.find(piece => !piece.isPlaced);
        if (nextPiece) {
        }
    }

}
