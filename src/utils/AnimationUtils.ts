import { DisplayObject } from 'pixi.js';

export class AnimationUtils {
    private static animations: Map<DisplayObject, any> = new Map();

    public static fadeIn(object: DisplayObject, duration: number = 0.5): void {
        object.alpha = 0;
        object.visible = true;
        this.animateProperty(object, 'alpha', 0, 1, duration);
    }

    public static fadeOut(object: DisplayObject, duration: number = 0.5): void {
        this.animateProperty(object, 'alpha', object.alpha, 0, duration, () => {
            object.visible = false;
        });
    }

    public static scaleIn(object: DisplayObject, duration: number = 0.5): void {
        object.scale.set(0);
        this.animateScale(object, 0, 1, duration);
    }

    public static pulse(object: DisplayObject, scale: number = 1.1, duration: number = 1): void {
        const originalScale = object.scale.x;
        this.animateScaleLoop(object, originalScale, scale, duration);
    }

    public static gentlePulse(object: DisplayObject, scale: number = 1.02, duration: number = 3): void {
        const originalScale = object.scale.x;
        this.animateScaleLoop(object, originalScale, scale, duration);
    }

    public static shake(object: DisplayObject, intensity: number = 10, duration: number = 0.5): void {
        const originalX = object.x;
        this.animateShake(object, originalX, intensity, duration);
    }

    public static bounce(object: DisplayObject, duration: number = 0.6): void {
        object.scale.set(0);
        this.animateBounce(object, duration);
    }

    public static slideInFromLeft(object: DisplayObject, duration: number = 0.5): void {
        const originalX = object.x;
        object.x = -(object as any).width;
        this.animateProperty(object, 'x', object.x, originalX, duration);
    }

    public static slideInFromRight(object: DisplayObject, duration: number = 0.5): void {
        const originalX = object.x;
        object.x = 1920 + (object as any).width;
        this.animateProperty(object, 'x', object.x, originalX, duration);
    }

    public static rotate(object: DisplayObject, angle: number, duration: number = 1): void {
        const targetRotation = angle * Math.PI / 180;
        this.animateProperty(object, 'rotation', object.rotation, targetRotation, duration);
    }

    public static wiggle(object: DisplayObject, intensity: number = 0.1, duration: number = 0.5): void {
        const originalRotation = object.rotation;
        this.animateWiggle(object, originalRotation, intensity, duration);
    }

    private static animateProperty(object: DisplayObject, property: string, from: number, to: number, duration: number, onComplete?: () => void): void {
        const startTime = Date.now();
        const startValue = from;
        const change = to - from;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);
            
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            const currentValue = startValue + change * easeProgress;
            
            if (property === 'alpha') {
                object.alpha = currentValue;
            } else if (property === 'x') {
                object.x = currentValue;
            } else if (property === 'y') {
                object.y = currentValue;
            } else if (property === 'rotation') {
                object.rotation = currentValue;
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                if (onComplete) onComplete();
                this.animations.delete(object);
            }
        };

        this.animations.set(object, animate);
        requestAnimationFrame(animate);
    }

    private static animateScale(object: DisplayObject, from: number, to: number, duration: number): void {
        const startTime = Date.now();
        const startValue = from;
        const change = to - from;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);
            
            const easeProgress = progress < 0.5 
                ? 4 * progress * progress * progress 
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;
            
            const currentValue = startValue + change * easeProgress;
            object.scale.set(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.animations.delete(object);
            }
        };

        this.animations.set(object, animate);
        requestAnimationFrame(animate);
    }

    private static animateScaleLoop(object: DisplayObject, from: number, to: number, duration: number): void {
        const startTime = Date.now();
        let direction = 1;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = (elapsed / (duration * 1000)) % 1;
            
            const easeProgress = Math.sin(progress * Math.PI);
            const currentValue = from + (to - from) * easeProgress * direction;
            object.scale.set(currentValue);

            if (direction === 1 && progress > 0.5) {
                direction = -1;
            } else if (direction === -1 && progress < 0.5) {
                direction = 1;
            }

            requestAnimationFrame(animate);
        };

        this.animations.set(object, animate);
        requestAnimationFrame(animate);
    }

    private static animateShake(object: DisplayObject, originalX: number, intensity: number, duration: number): void {
        const startTime = Date.now();
        let shakeCount = 0;
        const maxShakes = 4;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / (duration * 1000);
            
            if (progress < 1 && shakeCount < maxShakes) {
                const shakeOffset = Math.sin(progress * Math.PI * maxShakes) * intensity;
                object.x = originalX + shakeOffset;
                shakeCount++;
                requestAnimationFrame(animate);
            } else {
                object.x = originalX;
                this.animations.delete(object);
            }
        };

        this.animations.set(object, animate);
        requestAnimationFrame(animate);
    }

    private static animateBounce(object: DisplayObject, duration: number): void {
        const startTime = Date.now();
        const startValue = 0;
        const midValue = 1.2;
        const endValue = 1;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);
            
            let currentValue;
            if (progress < 0.5) {
                const halfProgress = progress * 2;
                currentValue = startValue + (midValue - startValue) * halfProgress;
            } else {
                const halfProgress = (progress - 0.5) * 2;
                currentValue = midValue + (endValue - midValue) * halfProgress;
            }
            
            object.scale.set(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.animations.delete(object);
            }
        };

        this.animations.set(object, animate);
        requestAnimationFrame(animate);
    }

    private static animateWiggle(object: DisplayObject, originalRotation: number, intensity: number, duration: number): void {
        const startTime = Date.now();
        let wiggleCount = 0;
        const maxWiggles = 3;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = elapsed / (duration * 1000);
            
            if (progress < 1 && wiggleCount < maxWiggles) {
                const wiggleOffset = Math.sin(progress * Math.PI * maxWiggles) * intensity;
                object.rotation = originalRotation + wiggleOffset;
                wiggleCount++;
                requestAnimationFrame(animate);
            } else {
                object.rotation = originalRotation;
                this.animations.delete(object);
            }
        };

        this.animations.set(object, animate);
        requestAnimationFrame(animate);
    }

    public static stopAnimation(object: DisplayObject): void {
        if (this.animations.has(object)) {
            this.animations.delete(object);
        }
    }

    public static moveTo(object: DisplayObject, targetX: number, targetY: number, duration: number = 1.0): void {
        const startX = object.x;
        const startY = object.y;
        let startTime: number | null = null;

        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = (currentTime - startTime) / (duration * 1000);

            if (progress < 1) {
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                
                object.x = startX + (targetX - startX) * easeProgress;
                object.y = startY + (targetY - startY) * easeProgress;
                requestAnimationFrame(animate);
            } else {
                object.x = targetX;
                object.y = targetY;
            }
        };
        requestAnimationFrame(animate);
    }

    public static moveToAndBack(object: DisplayObject, targetX: number, targetY: number, duration: number = 2.0): void {
        const startX = object.x;
        const startY = object.y;
        let startTime: number | null = null;

        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = (currentTime - startTime) / (duration * 1000);

            if (progress < 1) {
                let easeProgress: number;
                
                if (progress < 0.5) {
                    const halfProgress = progress * 2;
                    easeProgress = 1 - Math.pow(1 - halfProgress, 3);
                    object.x = startX + (targetX - startX) * easeProgress;
                    object.y = startY + (targetY - startY) * easeProgress;
                } else {
                    const halfProgress = (progress - 0.5) * 2;
                    easeProgress = Math.pow(halfProgress, 3);
                    object.x = targetX + (startX - targetX) * easeProgress;
                    object.y = targetY + (startY - targetY) * easeProgress;
                }
                
                requestAnimationFrame(animate);
            } else {
                object.x = startX;
                object.y = startY;
            }
        };
        requestAnimationFrame(animate);
    }
}