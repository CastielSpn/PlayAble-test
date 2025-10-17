import { Texture } from 'pixi.js';

export class AssetManager {
    private static instance: AssetManager;
    private assets: Map<string, Texture> = new Map();

    private constructor() {}

    public static getInstance(): AssetManager {
        if (!AssetManager.instance) {
            AssetManager.instance = new AssetManager();
        }
        return AssetManager.instance;
    }

    public async loadAssets(): Promise<void> {
        // Загружаем текстуры из файлов
        await this.loadImageAssets();
        
        // Создаем fallback текстуры только если изображения не загрузились
        this.createFallbackTextures();
    }

    private createFallbackTextures(): void {
        // Создаем текстуры для пазла (16 кусочков 4x4) только если не загружены
        for (let i = 0; i < 16; i++) {
            if (!this.assets.has(`puzzle_piece_${i}`)) {
                const canvas = document.createElement('canvas');
                canvas.width = 200;
                canvas.height = 200;
                const ctx = canvas.getContext('2d')!;
                
                // Создаем градиентный фон для каждого кусочка
                const gradient = ctx.createLinearGradient(0, 0, 200, 200);
                gradient.addColorStop(0, `hsl(${i * 40}, 70%, 60%)`);
                gradient.addColorStop(1, `hsl(${i * 40 + 20}, 70%, 40%)`);
                
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, 200, 200);
                
                // Добавляем номер кусочка
                ctx.fillStyle = 'white';
                ctx.font = '48px Arial';
                ctx.textAlign = 'center';
                ctx.fillText((i + 1).toString(), 100, 120);
                
                const texture = Texture.from(canvas);
                this.assets.set(`puzzle_piece_${i}`, texture);
            }
        }

        // Создаем текстуру для кнопки Play только если не загружена
        if (!this.assets.has('play_button')) {
            const playButtonCanvas = document.createElement('canvas');
            playButtonCanvas.width = 300;
            playButtonCanvas.height = 100;
            const playCtx = playButtonCanvas.getContext('2d')!;
            
            playCtx.fillStyle = '#4CAF50';
            playCtx.fillRect(0, 0, 300, 100);
            playCtx.fillStyle = 'white';
            playCtx.font = 'bold 32px Arial';
            playCtx.textAlign = 'center';
            playCtx.fillText('PLAY', 150, 60);
            
            const playTexture = Texture.from(playButtonCanvas);
            this.assets.set('play_button', playTexture);
        }

        // Создаем текстуру для логотипа только если не загружена
        if (!this.assets.has('logo')) {
            const logoCanvas = document.createElement('canvas');
            logoCanvas.width = 200;
            logoCanvas.height = 100;
            const logoCtx = logoCanvas.getContext('2d')!;
            
            logoCtx.fillStyle = '#2196F3';
            logoCtx.fillRect(0, 0, 200, 100);
            logoCtx.fillStyle = 'white';
            logoCtx.font = 'bold 24px Arial';
            logoCtx.textAlign = 'center';
            logoCtx.fillText('LOGO', 100, 60);
            
            const logoTexture = Texture.from(logoCanvas);
            this.assets.set('logo', logoTexture);
        }

        // Создаем текстуру для руки-туториала только если не загружена
        if (!this.assets.has('tutorial_hand')) {
            const handCanvas = document.createElement('canvas');
            handCanvas.width = 100;
            handCanvas.height = 100;
            const handCtx = handCanvas.getContext('2d')!;
            
            handCtx.fillStyle = '#FF9800';
            handCtx.beginPath();
            handCtx.arc(50, 50, 40, 0, Math.PI * 2);
            handCtx.fill();
            handCtx.fillStyle = 'white';
            handCtx.font = 'bold 20px Arial';
            handCtx.textAlign = 'center';
            handCtx.fillText('👆', 50, 60);
            
            const handTexture = Texture.from(handCanvas);
            this.assets.set('tutorial_hand', handTexture);
        }

        // Создаем текстуру для поля пазла только если не загружена
        if (!this.assets.has('puzzle_field')) {
            const puzzleFieldCanvas = document.createElement('canvas');
            puzzleFieldCanvas.width = 600;
            puzzleFieldCanvas.height = 600;
            const fieldCtx = puzzleFieldCanvas.getContext('2d')!;
            
            fieldCtx.fillStyle = '#333';
            fieldCtx.fillRect(0, 0, 600, 600);
            fieldCtx.strokeStyle = '#666';
            fieldCtx.lineWidth = 2;
            fieldCtx.strokeRect(0, 0, 600, 600);
            
            // Рисуем сетку 4x4
            fieldCtx.strokeStyle = '#555';
            fieldCtx.lineWidth = 1;
            for (let i = 1; i < 4; i++) {
                // Вертикальные линии
                fieldCtx.beginPath();
                fieldCtx.moveTo(i * 150, 0);
                fieldCtx.lineTo(i * 150, 600);
                fieldCtx.stroke();
                
                // Горизонтальные линии
                fieldCtx.beginPath();
                fieldCtx.moveTo(0, i * 150);
                fieldCtx.lineTo(600, i * 150);
                fieldCtx.stroke();
            }
            
            const puzzleFieldTexture = Texture.from(puzzleFieldCanvas);
            this.assets.set('puzzle_field', puzzleFieldTexture);
        }

        // Создаем текстуру для "Complete the puzzle" только если не загружена
        if (!this.assets.has('complete_puzzle_text')) {
            const completeTextCanvas = document.createElement('canvas');
            completeTextCanvas.width = 400;
            completeTextCanvas.height = 80;
            const completeCtx = completeTextCanvas.getContext('2d')!;
            
            completeCtx.fillStyle = '#FFFFFF';
            completeCtx.font = 'bold 32px Arial';
            completeCtx.textAlign = 'center';
            completeCtx.fillText('Complete the puzzle', 200, 50);
            
            const completeTexture = Texture.from(completeTextCanvas);
            this.assets.set('complete_puzzle_text', completeTexture);
        }

    }

    private async loadImageAssets(): Promise<void> {
        // Создаем папку assets в public для изображений
        const imageAssets = [
            { name: 'puzzle_piece_0', url: '/assets/puzzle/Puzzle_1.png' },
            { name: 'puzzle_piece_1', url: '/assets/puzzle/Puzzle_2.png' },
            { name: 'puzzle_piece_2', url: '/assets/puzzle/Puzzle_3.png' },
            { name: 'puzzle_piece_3', url: '/assets/puzzle/Puzzle_4.png' },
            { name: 'puzzle_piece_4', url: '/assets/puzzle/Puzzle_5.png' },
            { name: 'puzzle_piece_5', url: '/assets/puzzle/Puzzle_6.png' },
            { name: 'puzzle_piece_6', url: '/assets/puzzle/Puzzle_7.png' },
            { name: 'puzzle_piece_7', url: '/assets/puzzle/Puzzle_8.png' },
            { name: 'puzzle_piece_8', url: '/assets/puzzle/Puzzle_9.png' },
            { name: 'puzzle_piece_9', url: '/assets/puzzle/Puzzle_10.png' },
            { name: 'puzzle_piece_10', url: '/assets/puzzle/Puzzle_11.png' },
            { name: 'puzzle_piece_11', url: '/assets/puzzle/Puzzle_12.png' },
            { name: 'puzzle_piece_12', url: '/assets/puzzle/Puzzle_13.png' },
            { name: 'puzzle_piece_13', url: '/assets/puzzle/Puzzle_14.png' },
            { name: 'puzzle_piece_14', url: '/assets/puzzle/Puzzle_15.png' },
            { name: 'puzzle_piece_15', url: '/assets/puzzle/Puzzle_16.png' },
            { name: 'play_button', url: '/assets/ui/ButtonPlay.png' },
            { name: 'start_button', url: '/assets/ui/Button.png' },
            { name: 'logo', url: '/assets/ui/MJP_logo_side_label.png' },
            { name: 'tutorial_hand', url: '/assets/ui/hand.png' },
            { name: 'puzzle_field', url: '/assets/ui/GRID.png' },
            { name: 'puzzle_frame', url: '/assets/ui/Frame.png' },
            { name: 'filled_puzzles', url: '/assets/FilledPuzzles.png' },
            { name: 'background', url: '/assets/Preview.png' },
            { name: 'game_background', url: '/assets/bg.png' },
            { name: 'solve_puzzle_text', url: '/assets/Solve the puzzle.png' },
            { name: 'puzzle_tray', url: '/assets/ui/Bar.png' },
            { name: 'complete_puzzle_text', url: '/assets/Complete the puzzle_01.png' },
            { name: 'picture_change', url: '/assets/picture_change.png' }
        ];

        for (const asset of imageAssets) {
            try {
                const texture = await Texture.fromURL(asset.url);
                this.assets.set(asset.name, texture);
            } catch (error) {
            }
        }
    }

    public getTexture(name: string): Texture | undefined {
        return this.assets.get(name);
    }

    public hasTexture(name: string): boolean {
        return this.assets.has(name);
    }
}
