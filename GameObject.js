class GameObject {
    constructor(x, y, width, height, imageSrc, isPassable) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.image = new Image();
        this.image.src = imageSrc;
        this.isPassable = isPassable;
        this.imageLoaded = false;
        
        this.image.onload = () => {
            this.imageLoaded = true;
        };
    }

    setPassable(passable) {
        this.isPassable = passable;
    }

    togglePassable() {
        this.isPassable = !this.isPassable;
    }

    checkCollision(player) {
        return !(player.x + player.width <= this.x ||
            player.x >= this.x + this.width ||
            player.y + player.height <= this.y ||
            player.y >= this.y + this.height);
    }
    
    draw(ctx) {
        if (this.imageLoaded) {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            
            ctx.fillStyle = '#cccccc';
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }
}