class Projectile {
    constructor(x, y, direction, type, damage, source, size = 10) {
        this.x = x;
        this.y = y;
        this.width = size;
        this.height = size;
        this.direction = direction;
        this.type = type;
        this.damage = damage;
        this.source = source;
        this.speed = 4;
        this.isActive = true;
    }

    update() {
        if (this.type === 'horizontal') {
            if (this.direction === 'right') {
                this.x += this.speed;
            } else if (this.direction === 'left') {
                this.x -= this.speed;
            }
        } else if (this.type === 'vertical') {
            if (this.direction === 'down') {
                this.y += this.speed;
            } else if (this.direction === 'up') {
                this.y -= this.speed;
            }
        }
    }

    checkCollisionWithPlayer(player) {
        if (!player) return false;
        return !(this.x + this.width <= player.x ||
            this.x >= player.x + player.width ||
            this.y + this.height <= player.y ||
            this.y >= player.y + player.height);
    }

    checkCollisionWithBot(bot) {
        if (!bot) return false;
        return !(this.x + this.width <= bot.x ||
            this.x >= bot.x + bot.width ||
            this.y + this.height <= bot.y ||
            this.y >= bot.y + bot.height);
    }

    draw(ctx) {
        // Разный цвет и стиль для разных размеров снарядов
        if (this.width === 8) {
            // Снаряд бластера (8x8) - голубой с эффектом
            ctx.fillStyle = '#44aaff';
            ctx.fillRect(this.x, this.y, this.width, this.height);
            ctx.fillStyle = '#88ccff';
            ctx.fillRect(this.x + 2, this.y + 2, this.width - 4, this.height - 4);
        } else {
            // Обычный снаряд (10x10) - оранжевый
            ctx.fillStyle = 'orange';
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }
}