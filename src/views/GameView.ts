import { Sprite } from 'pixi.js';
import { BaseView } from './BaseView';
import { AssetManager } from '../managers/AssetManager';
import { PuzzlePiece } from '../types/GameTypes';
import { AnimationUtils } from '../utils/AnimationUtils';

export class GameView extends BaseView {
    private puzzleField!: Sprite;
    private puzzleFrame!: Sprite;
    private puzzlePreview!: Sprite;
    private filledPuzzles!: Sprite;
    private puzzleTray!: Sprite;
    private completePuzzleText!: Sprite;
    private puzzlePieces: Map<number, Sprite> = new Map();
    private playButton!: Sprite;
    private logo!: Sprite;
    private tutorialHand!: Sprite;
    private onPieceClick?: (pieceId: number) => void;
    private draggedPiece: Sprite | null = null;
    private dragOffset: { x: number; y: number } = { x: 0, y: 0 };
    private model: any;

    constructor(_app?: any) {
        super();
        this.createUI();
        this.setupEventListeners();
    }

    private createUI(): void {
        const assetManager = AssetManager.getInstance();

        const puzzlePreviewTexture = assetManager.getTexture('background');
        this.puzzlePreview = new Sprite(puzzlePreviewTexture);
        
        if (this.deviceUtils.isMobile()) {
            this.puzzlePreview.x = this.gameWidth / 2 - 240;
            this.puzzlePreview.y = 200;
            this.puzzlePreview.scale.set(0.8);
        } else if (this.deviceUtils.isTablet()) {
            this.puzzlePreview.x = this.gameWidth - 630;
            this.puzzlePreview.y = 160;
            this.puzzlePreview.scale.set(0.9);
        } else {
            this.puzzlePreview.x = this.gameWidth - 950;
            this.puzzlePreview.y = 80;
        }
        
        this.addChild(this.puzzlePreview);

        const puzzleFieldTexture = assetManager.getTexture('puzzle_field');
        this.puzzleField = new Sprite(puzzleFieldTexture);
        
        if (this.deviceUtils.isMobile()) {
            this.puzzleField.x = this.gameWidth / 2 - 240;
            this.puzzleField.y = 200;
            this.puzzleField.scale.set(0.8);
        } else if (this.deviceUtils.isTablet()) {
            this.puzzleField.x = this.gameWidth - 630;
            this.puzzleField.y = 160;
            this.puzzleField.scale.set(0.9);
        } else {
            this.puzzleField.x = this.gameWidth - 950;
            this.puzzleField.y = 80;
        }
        
        this.addChild(this.puzzleField);


        const playButtonTexture = assetManager.getTexture('play_button');
        this.playButton = new Sprite(playButtonTexture);
        this.playButton.x = this.gameWidth - 1400;
        this.playButton.y = 840;
        this.playButton.anchor.set(0.5);
        this.playButton.eventMode = 'static';
        this.playButton.cursor = 'pointer';
        this.addChild(this.playButton);

        const logoTexture = assetManager.getTexture('logo');
        this.logo = new Sprite(logoTexture);
        this.logo.x = 0;
        this.logo.y = 50;
        this.addChild(this.logo);


        this.animatePlayButton();

        const puzzleFrameTexture = assetManager.getTexture('puzzle_frame');
        this.puzzleFrame = new Sprite(puzzleFrameTexture);
        
        if (this.deviceUtils.isMobile()) {
            this.puzzleFrame.x = this.gameWidth / 2 - 240;
            this.puzzleFrame.y = 200;
            this.puzzleFrame.scale.set(0.8);
        } else if (this.deviceUtils.isTablet()) {
            this.puzzleFrame.x = this.gameWidth - 630;
            this.puzzleFrame.y = 160;
            this.puzzleFrame.scale.set(0.9);
        } else {
            this.puzzleFrame.x = this.gameWidth - 965;
            this.puzzleFrame.y = 65;
        }
        
        this.addChild(this.puzzleFrame);

        const filledPuzzlesTexture = assetManager.getTexture('filled_puzzles');
        this.filledPuzzles = new Sprite(filledPuzzlesTexture);
        
        if (this.deviceUtils.isMobile()) {
            this.filledPuzzles.x = this.gameWidth / 2 - 240;
            this.filledPuzzles.y = 200;
            this.filledPuzzles.scale.set(0.8);
        } else if (this.deviceUtils.isTablet()) {
            this.filledPuzzles.x = this.gameWidth - 630;
            this.filledPuzzles.y = 160;
            this.filledPuzzles.scale.set(0.9);
        } else {
            this.filledPuzzles.x = this.gameWidth - 945;
            this.filledPuzzles.y = 80;
        }
        
        this.filledPuzzles.eventMode = 'none';
        this.filledPuzzles.interactiveChildren = false;
        this.addChild(this.filledPuzzles);

        const puzzleTrayTexture = assetManager.getTexture('puzzle_tray');
        this.puzzleTray = new Sprite(puzzleTrayTexture);
        
        if (this.deviceUtils.isMobile()) {
            this.puzzleTray.x = this.gameWidth / 2 - 200;
            this.puzzleTray.y = 520;
            this.puzzleTray.scale.set(1.0);
        } else if (this.deviceUtils.isTablet()) {
            this.puzzleTray.x = this.gameWidth / 2 - 250;
            this.puzzleTray.y = 520;
            this.puzzleTray.scale.set(1.1);
        } else {
            this.puzzleTray.x = 15;
            this.puzzleTray.y = 450;
            this.puzzleTray.scale.set(1.2);
        }
        
        this.addChild(this.puzzleTray);

        const completePuzzleTexture = assetManager.getTexture('complete_puzzle_text');
        this.completePuzzleText = new Sprite(completePuzzleTexture);
        this.completePuzzleText.anchor.set(0.5);
        
        if (this.deviceUtils.isMobile()) {
            this.completePuzzleText.x = this.gameWidth / 2;
            this.completePuzzleText.y = 350;
            this.completePuzzleText.scale.set(0.8);
        } else if (this.deviceUtils.isTablet()) {
            this.completePuzzleText.x = this.gameWidth / 2;
            this.completePuzzleText.y = 350;
            this.completePuzzleText.scale.set(0.9);
        } else {
            this.completePuzzleText.x = 500;
            this.completePuzzleText.y = 300;
            this.completePuzzleText.scale.set(1.0);
        }
        
        this.addChild(this.completePuzzleText);
        this.setChildIndex(this.completePuzzleText, this.children.length - 1);

        const handTexture = assetManager.getTexture('tutorial_hand');
        this.tutorialHand = new Sprite(handTexture);
        this.tutorialHand.anchor.set(0.5);
        this.tutorialHand.x = 250;
        this.tutorialHand.y = 650;
        this.tutorialHand.visible = true;
        this.addChild(this.tutorialHand);
        
        this.setChildIndex(this.tutorialHand, this.children.length - 1);
    }



    private setupEventListeners(): void {
        this.playButton.on('pointerdown', () => {
            window.open('https://play.google.com/store/apps/details?id=com.bandagames.mpuzzle.gp&hl=ru', '_blank');
        });

        this.eventMode = 'static';
        this.on('pointerdown', this.onPointerDown.bind(this));
        this.on('pointermove', this.onPointerMove.bind(this));
        this.on('pointerup', this.onPointerUp.bind(this));
    }

    private onPointerDown(event: any): void {
        const piece = event.target as Sprite;
        if (piece && (piece as any).data?.pieceId !== undefined && this.puzzlePieces.has((piece as any).data.pieceId)) {
            const pieceId = (piece as any).data.pieceId;
            const pieceData = this.puzzlePieces.get(pieceId);
            if (pieceData && (pieceData as any).data?.isPlaced) {
                return;
            }
            
            this.draggedPiece = piece;
            this.dragOffset.x = event.data.global.x - piece.x;
            this.dragOffset.y = event.data.global.y - piece.y;
            
            piece.scale.set(1.2);
            piece.tint = 0xFFFF00;
            
            if (this.tutorialHand) {
                this.tutorialHand.visible = false;
            }
        }
    }

    private onPointerMove(event: any): void {
        if (this.draggedPiece) {
            this.draggedPiece.x = event.data.global.x - this.dragOffset.x;
            this.draggedPiece.y = event.data.global.y - this.dragOffset.y;
        }
    }

    private onPointerUp(_event: any): void {
        if (this.draggedPiece) {
            const pieceId = (this.draggedPiece as any).data?.pieceId;
            if (pieceId !== undefined && this.onPieceClick) {
                this.onPieceClick(pieceId);
            }
            
            // Возвращаем исходный масштаб только если пазл не был размещен
            const pieceData = this.puzzlePieces.get(pieceId);
            if (pieceData && !(pieceData as any).data?.isPlaced) {
                if (this.deviceUtils.isMobile()) {
                    this.draggedPiece.scale.set(0.9);
                } else if (this.deviceUtils.isTablet()) {
                    this.draggedPiece.scale.set(1.0);
                } else {
                    this.draggedPiece.scale.set(1.6);
                }
                
                // Возвращаем исходный цвет
                this.draggedPiece.tint = 0xFFFFFF;
                
                // Возвращаем пазл в исходную позицию в лотке
                const piece = this.model?.getPuzzlePiece(pieceId);
                if (piece) {
                    const pieceSize = this.deviceUtils.getResponsiveValue(140, 130, 130);
                    this.draggedPiece.x = piece.x + pieceSize / 2;
                    this.draggedPiece.y = piece.y + pieceSize / 2;
                }
            }
            
            this.draggedPiece = null;
        }
    }

    public createPuzzlePieces(pieces: PuzzlePiece[]): void {
        const assetManager = AssetManager.getInstance();
        
        pieces.forEach(piece => {
            const texture = assetManager.getTexture(piece.texture);
            const sprite = new Sprite(texture);
            sprite.anchor.set(0.5);
            
            const pieceSize = this.deviceUtils.getResponsiveValue(140, 130, 130);
            sprite.x = piece.x + pieceSize / 2;
            sprite.y = piece.y + pieceSize / 2;
            
            if (this.deviceUtils.isMobile()) {
                sprite.scale.set(0.9);
            } else if (this.deviceUtils.isTablet()) {
                sprite.scale.set(1.0);
            } else {
                sprite.scale.set(1.6);
            }
            
            if (piece.isPlaced) {
                sprite.eventMode = 'none';
                sprite.cursor = 'default';
            } else {
                sprite.eventMode = 'static';
                sprite.cursor = 'pointer';
            }
            
            (sprite as any).data = { 
                pieceId: piece.id,
                isPlaced: piece.isPlaced
            };
            
            this.puzzlePieces.set(piece.id, sprite);
            this.addChild(sprite);
        });
    }

    public updatePuzzlePiece(pieceId: number, x: number, y: number, isPlaced: boolean): void {
        const sprite = this.puzzlePieces.get(pieceId);
        if (sprite) {
            if (isPlaced) {
                const pieceSize = this.deviceUtils.getResponsiveValue(140, 130, 130);
                // Используем точные координаты из модели, а не переданные параметры
                const piece = this.model?.getPuzzlePiece(pieceId);
                if (piece) {
                    sprite.x = piece.correctX + pieceSize / 2;
                    sprite.y = piece.correctY + pieceSize / 2;
                } else {
                    sprite.x = x + pieceSize / 2;
                    sprite.y = y + pieceSize / 2;
                }
                sprite.tint = 0xFFFFFF;
                sprite.eventMode = 'none';
                (sprite as any).data.isPlaced = true;
                
                if (this.deviceUtils.isMobile()) {
                    sprite.scale.set(0.9);
                } else if (this.deviceUtils.isTablet()) {
                    sprite.scale.set(1.0);
                } else {
                    sprite.scale.set(1.6);
                }
                
            } else {
                AnimationUtils.shake(sprite, 15, 0.6);
                sprite.tint = 0xFF0000;
                
                setTimeout(() => {
                    sprite.tint = 0xFFFFFF;
                    if (this.deviceUtils.isMobile()) {
                        sprite.scale.set(0.9);
                    } else if (this.deviceUtils.isTablet()) {
                        sprite.scale.set(1.0);
                    } else {
                        sprite.scale.set(1.6);
                    }
                    
                    // Возвращаем пазл в исходную позицию в лотке
                    const piece = this.model?.getPuzzlePiece(pieceId);
                    if (piece) {
                        const pieceSize = this.deviceUtils.getResponsiveValue(140, 130, 130);
                        sprite.x = piece.x + pieceSize / 2;
                        sprite.y = piece.y + pieceSize / 2;
                    }
                }, 500);
            }
        }
    }

    public showTutorialHand(_targetX: number, _targetY: number): void {
        if (this.tutorialHand) {
            this.tutorialHand.visible = true;
            
            AnimationUtils.moveToAndBack(this.tutorialHand, 1150, 200, 7.0);
            
            this.animateTutorialHand();
        }
    }

    private animateTutorialHand(): void {
        if (!this.tutorialHand || !this.tutorialHand.visible) return;
        AnimationUtils.pulse(this.tutorialHand, 1.3, 1.0);
        AnimationUtils.wiggle(this.tutorialHand, 0.2, 0.8);
    }

    private animatePlayButton(): void {
        AnimationUtils.pulse(this.playButton, 1.05, 2.0);
    }

    public setOnPieceClick(callback: (pieceId: number) => void): void {
        this.onPieceClick = callback;
    }


    public show(): void {
        this.visible = true;
        AnimationUtils.fadeIn(this, 0.8);
        AnimationUtils.slideInFromRight(this.playButton, 1.0);
        AnimationUtils.slideInFromLeft(this.logo, 1.0);
    }

    public hide(): void {
        AnimationUtils.fadeOut(this, 0.5);
    }

    public update(_deltaTime: number): void {
    }
}