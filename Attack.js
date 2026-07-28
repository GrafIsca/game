class Attack {
    constructor(weapon, sourceX, sourceY, targetX, targetY) {
        this.weapon = weapon;
        this.sourceX = sourceX;
        this.sourceY = sourceY;
        this.targetX = targetX;
        this.targetY = targetY;
        this.damage = weapon.damage;
        this.isActive = true;
        this.timer = 0;
        this.duration = 30;
    }
    
    update() {
        this.timer++;
        if (this.timer >= this.duration) {
            this.isActive = false;
        }
    }
    
    draw(ctx) {
        if (this.isActive) {
            ctx.beginPath();
            ctx.moveTo(this.sourceX + 25, this.sourceY + 25);
            ctx.lineTo(this.targetX + 25, this.targetY + 25);
            ctx.strokeStyle = 'red';
            ctx.lineWidth = 3;
            ctx.stroke();
            
            ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
            ctx.fillRect(this.targetX, this.targetY, 50, 50);
        }
    }
}