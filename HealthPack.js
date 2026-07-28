class HealthPack {
    constructor(x, y, width, height, imageSrc) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.image = new Image();
        this.image.src = imageSrc;
        this.isPickedUp = false;
        this.healAmount = 5;
        this.imageLoaded = false;
        
        this.image.onload = () => {
            this.imageLoaded = true;
        };
    }
    
    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }
    
    drop(playerX, playerY) {
        this.isPickedUp = false;
        this.x = playerX;
        this.y = playerY;
    }
    
    checkCollision(player) {
        return !(player.x + player.width <= this.x ||
            player.x >= this.x + this.width ||
            player.y + player.height <= this.y ||
            player.y >= this.y + this.height);
    }
    
    draw(ctx) {
        if (this.imageLoaded && this.image.complete) {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            // Пока изображение не загрузилось, рисуем розовый квадрат
            ctx.fillStyle = 'pink';
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }
}