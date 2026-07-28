class Weapon {
    constructor(name, damage, type, imageSrcRight, imageSrcLeft, manaCost = 5, projectileSize = 10) {
        this.name = name;     
        this.damage = damage;  
        this.type = type;
        this.manaCost = manaCost;
        this.projectileSize = projectileSize;
        
        // Два спрайта для направлений
        this.imageRight = new Image();
        this.imageRight.src = imageSrcRight;
        this.imageLeft = new Image();
        this.imageLeft.src = imageSrcLeft;
        
        this.currentImage = this.imageRight;
        this.imageLoaded = false;
        
        this.x = 0;
        this.y = 0;
        this.width = 70;
        this.height = 25;
        this.isPickedUp = false;
        
        let loadedCount = 0;
        const checkLoaded = () => {
            loadedCount++;
            if (loadedCount === 2) {
                this.imageLoaded = true;
            }
        };
        
        this.imageRight.onload = checkLoaded;
        this.imageLeft.onload = checkLoaded;
    }
    
    setDirection(direction) {
        if (direction === 'right') {
            this.currentImage = this.imageRight;
        } else if (direction === 'left') {
            this.currentImage = this.imageLeft;
        }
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
    
    update(playerX, playerY, playerDirection) {
        if (this.isPickedUp) {
            this.x = playerX - 8;
            this.y = playerY + 19;
            this.setDirection(playerDirection);
        }
    }
    
    draw(ctx) {
        if (this.imageLoaded && this.currentImage.complete) {
            ctx.drawImage(this.currentImage, this.x, this.y, this.width, this.height);
        } else {
            ctx.fillStyle = '#888888';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.fillStyle = 'black';
            ctx.font = '12px Arial';
            ctx.fillText(this.name, this.x, this.y - 5);
        }
    }
    
    checkCollision(player) {
        return !(player.x + player.width <= this.x ||
            player.x >= this.x + this.width ||
            player.y + player.height <= this.y ||
            player.y >= this.y + this.height);
    }
}