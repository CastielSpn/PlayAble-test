export interface PuzzlePiece {
    id: number;
    x: number;
    y: number;
    width: number;
    height: number;
    correctX: number;
    correctY: number;
    isPlaced: boolean;
    isDragging: boolean;
    texture: string;
}

export interface GameState {
    currentScene: 'intro' | 'game' | 'packshot';
    puzzlePieces: PuzzlePiece[];
    placedPieces: number;
    totalPieces: number;
    isComplete: boolean;
    tutorialHandVisible: boolean;
    tutorialTargetPiece: number | null;
}

export interface GameConfig {
    puzzlePieces: number;
    puzzleImage: string;
    logoTexture: string;
    playButtonTexture: string;
    handTexture: string;
    gameLink: string;
}

export interface SceneConfig {
    width: number;
    height: number;
    backgroundColor: number;
}
