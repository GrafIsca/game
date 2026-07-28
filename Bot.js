class Bot {
    constructor(x, y, width, height, animator, name) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.animator = animator;
        this.name = name;
        this.health = 10;
        
        // Движение
        this.dx = 0;
        this.dy = 0;
        this.directionChangeTimer = 0;
        this.speed = 1.5;
        
        // Стрельба
        this.shootCooldown = 0;
    }
    
    takeDamage(damage) {
        this.health -= damage;
        console.log(`Бот ${this.name} получил урон! Здоровье: ${this.health}`);
        return this.health;
    }
    
    isAlive() {
        return this.health > 0;
    }
    
    canSeePlayer(player, gameObjects) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 400) return false;
        
        // Проверяем по горизонтали
        if (Math.abs(this.y + this.height/2 - (player.y + player.height/2)) < 50) {
            const stepX = player.x > this.x ? 1 : -1;
            let checkX = this.x + (stepX > 0 ? this.width : 0);
            const targetX = player.x + (stepX > 0 ? 0 : player.width);
            
            while ((stepX > 0 && checkX < targetX) || (stepX < 0 && checkX > targetX)) {
                const checkRect = { x: checkX, y: this.y, width: 5, height: this.height };
                for (let obj of gameObjects) {
                    if (!obj.isPassable && obj.checkCollision(checkRect)) return false;
                }
                checkX += stepX * 10;
            }
            return true;
        }
        
        // Проверяем по вертикали
        if (Math.abs(this.x + this.width/2 - (player.x + player.width/2)) < 50) {
            const stepY = player.y > this.y ? 1 : -1;
            let checkY = this.y + (stepY > 0 ? this.height : 0);
            const targetY = player.y + (stepY > 0 ? 0 : player.height);
            
            while ((stepY > 0 && checkY < targetY) || (stepY < 0 && checkY > targetY)) {
                const checkRect = { x: this.x, y: checkY, width: this.width, height: 5 };
                for (let obj of gameObjects) {
                    if (!obj.isPassable && obj.checkCollision(checkRect)) return false;
                }
                checkY += stepY * 10;
            }
            return true;
        }
        
        return false;
    }
    
    getShootDirection(player) {
        const dx = Math.abs(player.x - this.x);
        const dy = Math.abs(player.y - this.y);
        
        // Определяем куда стрелять (по горизонтали или вертикали)
        if (dy < 50 && Math.abs(this.y + this.height/2 - (player.y + player.height/2)) < 50) {
            // По горизонтали
            if (player.x < this.x) return { direction: 'left', type: 'horizontal' };
            else return { direction: 'right', type: 'horizontal' };
        } else if (dx < 50 && Math.abs(this.x + this.width/2 - (player.x + player.width/2)) < 50) {
            // По вертикали
            if (player.y < this.y) return { direction: 'up', type: 'vertical' };
            else return { direction: 'down', type: 'vertical' };
        }
        
        // По умолчанию горизонтально в сторону игрока
        if (player.x < this.x) return { direction: 'left', type: 'horizontal' };
        else return { direction: 'right', type: 'horizontal' };
    }
    
    changeDirection() {
        const dirs = [
            { dx: -this.speed, dy: 0 }, { dx: this.speed, dy: 0 },
            { dx: 0, dy: -this.speed }, { dx: 0, dy: this.speed }
        ];
        const d = dirs[Math.floor(Math.random() * dirs.length)];
        this.dx = d.dx;
        this.dy = d.dy;
    }
    
    tryMove(gameObjects) {
        this.x += this.dx;
        for (let obj of gameObjects) {
            if (!obj.isPassable && obj.checkCollision(this)) {
                this.x -= this.dx;
                break;
            }
        }
        
        this.y += this.dy;
        for (let obj of gameObjects) {
            if (!obj.isPassable && obj.checkCollision(this)) {
                this.y -= this.dy;
                break;
            }
        }
    }
    
    update(gameObjects, player, projectilesArray) {
        if (this.shootCooldown > 0) this.shootCooldown--;
        
        this.directionChangeTimer++;
        if (this.directionChangeTimer >= 120) {
            this.changeDirection();
            this.directionChangeTimer = 0;
        }
        
        this.tryMove(gameObjects);
        this.animator.update(this.dx, this.dy);
        
        if (this.shootCooldown <= 0 && this.canSeePlayer(player, gameObjects)) {
            this.shoot(player, projectilesArray);
            this.shootCooldown = 60;
        }
    }
    
    shoot(player, projectilesArray) {
        const shootInfo = this.getShootDirection(player);
        
        let projectile = new Projectile(
            this.x + this.width/2 - 5,
            this.y + this.height/2 - 5,
            shootInfo.direction,
            shootInfo.type,
            2,
            'bot'
        );
        projectilesArray.push(projectile);
    }
    
    draw(ctx) {
        const img = this.animator.getImage();
        if (img && img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, this.x, this.y, this.width, this.height);
        } else {
            ctx.fillStyle = 'red';
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
        
        ctx.fillStyle = 'black';
        ctx.font = '14px Arial';
        ctx.fillText(`${this.name} (${this.health})`, this.x, this.y - 5);
    }
}