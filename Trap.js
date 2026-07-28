class Trap {
    constructor(x, y, width, height, dangerousImageSrc, safeImageSrc) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.isDangerous = true;
        this.damage = 2;
        
        // Загружаем спрайты
        this.dangerousImage = new Image();
        this.dangerousImage.src = dangerousImageSrc;
        this.safeImage = new Image();
        this.safeImage.src = safeImageSrc;
        
        this.currentImage = this.dangerousImage;
        this.imageLoaded = false;
        
        // Таймер для смены состояния (каждые 2 секунды = 120 кадров при 60 FPS)
        this.stateTimer = 0;
        this.stateDelay = 210;
        
        // КУЛДАУН УРОНА - чтобы не получать урон каждый кадр
        this.damageCooldown = 0;
        
        let loadedCount = 0;
        const checkLoaded = () => {
            loadedCount++;
            if (loadedCount === 2) {
                this.imageLoaded = true;
            }
        };
        
        this.dangerousImage.onload = checkLoaded;
        this.safeImage.onload = checkLoaded;
    }
    
    update() {
        this.stateTimer++;
        if (this.stateTimer >= this.stateDelay) {
            this.stateTimer = 0;
            this.isDangerous = !this.isDangerous;
            this.currentImage = this.isDangerous ? this.dangerousImage : this.safeImage;
        }
        
        // Уменьшаем кулдаун урона
        if (this.damageCooldown > 0) {
            this.damageCooldown--;
        }
    }
    
    checkCollision(player) {
        return !(player.x + player.width <= this.x ||
            player.x >= this.x + this.width ||
            player.y + player.height <= this.y ||
            player.y >= this.y + this.height);
    }
    
    tryDamage(player) {
        // Наносим урон только если ловушка опасна, кулдаун прошел, и игрок на ней
        if (this.isDangerous && this.damageCooldown === 0 && this.checkCollision(player)) {
            player.takeDamage(this.damage);
            this.damageCooldown = 60; // 1 секунда при 60 FPS
            console.log(`⚠️ Ловушка нанесла ${this.damage} урона! Здоровье игрока: ${player.health}/${player.maxHealth}`);
            return true;
        }
        return false;
    }
    
    draw(ctx) {
        if (this.imageLoaded && this.currentImage.complete) {
            ctx.drawImage(this.currentImage, this.x, this.y, this.width, this.height);
        } else {
            // Запасной вариант - рисуем прямоугольник
            ctx.fillStyle = this.isDangerous ? '#ff0000' : '#00ff00';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.fillStyle = 'black';
            ctx.font = '12px Arial';
            ctx.fillText(this.isDangerous ? '⚠️' : '✓', this.x + this.width/2 - 5, this.y + this.height/2 + 5);
        }
    }
}