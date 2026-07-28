class Animator {
    constructor(rightIdle, rightWalk, leftIdle, leftWalk) {
        this.rightIdle = rightIdle;
        this.rightWalk = rightWalk;
        this.leftIdle = leftIdle;
        this.leftWalk = leftWalk;
        
        this.currentDirection = 'right'; 
        this.isWalking = false;
        this.currentFrame = 0;
        this.frameTimer = 0;
        this.frameDelay = 30; 
        
        this.currentImage = rightIdle[0]; 
    }
    
    
    update(dx, dy) {
        // Определяем направление (только горизонтальное)
        if (dx > 0) {
            this.currentDirection = 'right';
            this.isWalking = true;
        } else if (dx < 0) {
            this.currentDirection = 'left';
            this.isWalking = true;
        } else {
            this.isWalking = false;
        }
        
        // Выбираем нужный массив картинок
        let spriteSet;
        if (this.currentDirection === 'right') {
            spriteSet = this.isWalking ? this.rightWalk : this.rightIdle;
        } else {
            spriteSet = this.isWalking ? this.leftWalk : this.leftIdle;
        }
        
        // Анимация (смена кадров)
        if (this.isWalking) {
            this.frameTimer++;
            if (this.frameTimer >= this.frameDelay) {
                this.frameTimer = 0;
                this.currentFrame = (this.currentFrame + 1) % spriteSet.length;
            }
        } else {
            this.currentFrame = 0;
            this.frameTimer = 0;
        }
        
        this.currentImage = spriteSet[this.currentFrame];
    }
    
    
    getImage() {
        return this.currentImage;
    }
    
    // Загрузить все картинки (возвращает Promise)
    static loadImages(paths) {
        const promises = paths.map(src => {
            return new Promise((resolve) => {
                const img = new Image();
                img.src = src;
                img.onload = () => resolve(img);
                img.onerror = () => resolve(null);
            });
        });
        return Promise.all(promises);
    }
}