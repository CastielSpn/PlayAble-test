export interface DeviceInfo {
    type: 'desktop' | 'tablet' | 'mobile';
    width: number;
    height: number;
    scale: number;
    isLandscape: boolean;
}

export class DeviceUtils {
    private static instance: DeviceUtils;
    private deviceInfo!: DeviceInfo;

    private constructor() {
        this.updateDeviceInfo();
        this.setupResizeListener();
    }

    public static getInstance(): DeviceUtils {
        if (!DeviceUtils.instance) {
            DeviceUtils.instance = new DeviceUtils();
        }
        return DeviceUtils.instance;
    }

    private updateDeviceInfo(): void {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const isLandscape = width > height;

        let type: 'desktop' | 'tablet' | 'mobile';
        let scale: number;

            if (width >= 1200) {
                type = 'desktop';
                scale = 1.0;
        } else if (width >= 768) {
            type = 'tablet';
            scale = Math.min(width / 1920, height / 1080);
        } else {
            type = 'mobile';
            scale = Math.min(width / 1920, height / 1080);
        }

        this.deviceInfo = {
            type,
            width,
            height,
            scale,
            isLandscape
        };
    }

    private setupResizeListener(): void {
        window.addEventListener('resize', () => {
            this.updateDeviceInfo();
        });
    }

    public getDeviceInfo(): DeviceInfo {
        return { ...this.deviceInfo };
    }

    public getGameDimensions(): { width: number; height: number } {
        const { width, height, scale } = this.deviceInfo;
        
        if (this.deviceInfo.type === 'mobile') {
            return { width, height };
        }
        return {
            width: Math.min(width, 1920 * scale),
            height: Math.min(height, 1080 * scale)
        };
    }

    public getScale(): number {
        return this.deviceInfo.scale;
    }

    public isMobile(): boolean {
        return this.deviceInfo.type === 'mobile';
    }

    public isTablet(): boolean {
        return this.deviceInfo.type === 'tablet';
    }

    public isDesktop(): boolean {
        return this.deviceInfo.type === 'desktop';
    }

    public getResponsiveValue(desktop: number, tablet: number, mobile: number): number {
        switch (this.deviceInfo.type) {
            case 'desktop':
                return desktop;
            case 'tablet':
                return tablet;
            case 'mobile':
                return mobile;
            default:
                return desktop;
        }
    }

    public getResponsiveFontSize(baseSize: number): number {
        const scale = this.getScale();
        return Math.max(baseSize * scale, 12);
    }

    public getResponsiveSpacing(baseSpacing: number): number {
        return baseSpacing * this.getScale();
    }
}
