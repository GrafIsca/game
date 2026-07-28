class Player {
    constructor(x, y, width, height, animator, name) {
        this.x = x;//
        this.y = y;//
        this.width = width;//
        this.height = height;//
        this.animator = animator;//
        this.name = name;//
        this.health = 10;//
        this.maxHealth = 10;
        this.armor = 5;
        this.maxArmor = 5;
        this.hasWeapon = false;
        this.currentWeapon = null;
        this.hasHealthPack = false;
        
        // Мана
        this.mana = 100;
        this.maxMana = 100;
        this.manaRegenTimer = 0;
        
        // Для восстановления брони
        this.lastDamageTime = 0;
        this.armorRegenTimer = 0;
        this.armorRegenAmount = 1;
        
        // Изображение аптечки в инвентаре
        this.healthPackImage = new Image();
        this.healthPackImage.src = 'спрайты/аптечка.png';
        this.healthPackImageLoaded = false;
        
        this.healthPackImage.onload = () => {
            this.healthPackImageLoaded = true;
        };
        
        // Движение
        this.dx = 0;
        this.dy = 0;
    }

    takeDamage(damage) {
        this.lastDamageTime = Date.now();
        let remainingDamage = damage;
        if (this.armor > 0) {
            if (this.armor >= remainingDamage) {
                this.armor -= remainingDamage;
                remainingDamage = 0;
            } else {
                const absorbed = this.armor;
                remainingDamage -= this.armor;
                this.armor = 0;
            }
        }

        if (remainingDamage > 0) {
            this.health -= remainingDamage;
        }
        
        return { health: this.health, armor: this.armor };
    }
    
    updateArmorRegen() {
        if (this.armor >= this.maxArmor) return;
        
        const now = Date.now();
        const timeSinceLastDamage = (now - this.lastDamageTime) / 1000;
        
        if (timeSinceLastDamage >= 5) {
            this.armorRegenTimer++;
            if (this.armorRegenTimer >= 60) {
                this.armorRegenTimer = 0;
                if (this.armor < this.maxArmor) {
                    this.armor = Math.min(this.maxArmor, this.armor + this.armorRegenAmount);
                }
            }
        } else {
            this.armorRegenTimer = 0;
        }
    }
    
    updateMana() {
        if (this.mana >= this.maxMana) return;
        this.manaRegenTimer++;
        if (this.manaRegenTimer >= 120) {
            this.manaRegenTimer = 0;
            this.mana = Math.min(this.maxMana, this.mana + 3);
        }
    }
    
    spendMana(amount) {
        if (this.mana >= amount) {
            this.mana -= amount;
            return true;
        }
        return false;
    }

    move(dx, dy) {
        this.x += dx;
        this.y += dy;
    }
    
    tryMove(dx, dy, gameObjects) {
        if (dx !== 0) {
            this.x += dx;
            for (let obj of gameObjects) {
                if (!obj.isPassable && obj.checkCollision(this)) {
                    this.x -= dx;
                    break;
                }
            }
        }
        
        if (dy !== 0) {
            this.y += dy;
            for (let obj of gameObjects) {
                if (!obj.isPassable && obj.checkCollision(this)) {
                    this.y -= dy;
                    break;
                }
            }
        }
        return true;
    }
    
    updateAnimation(dx, dy) {
        this.animator.update(dx, dy);
    }
    
    shoot(projectiles, targetDirection = null) {
    if (!this.hasWeapon || !this.currentWeapon) {
        console.log("Нет оружия! Подберите оружие нажав E");
        return false;
    }
    
    if (!this.spendMana(this.currentWeapon.manaCost)) {
        console.log(`Недостаточно маны! Нужно ${this.currentWeapon.manaCost}`);
        return false;
    }
    
    let direction = targetDirection;
    
    if (!direction) {
        if (this.dy < 0) {
            direction = 'up';
        } else if (this.dy > 0) {
            direction = 'down';
        } else if (this.dx > 0) {
            direction = 'right';
        } else if (this.dx < 0) {
            direction = 'left';
        } else {
            direction = this.animator.currentDirection;
        }
    }
    
    let type = (direction === 'up' || direction === 'down') ? 'vertical' : 'horizontal';
    
    // ОТЛАДКА: выводим размер снаряда
    console.log(`Создан снаряд из ${this.currentWeapon.name}, размер: ${this.currentWeapon.projectileSize}x${this.currentWeapon.projectileSize}`);
    
    let projectile = new Projectile(
        this.x + this.width/2 - this.currentWeapon.projectileSize/2, 
        this.y + this.height/2 - this.currentWeapon.projectileSize/2,
        direction,
        type,
        this.currentWeapon.damage,
        'player',
        this.currentWeapon.projectileSize
    );
    projectiles.push(projectile);
    console.log(`Выстрел из ${this.currentWeapon.name}! Урон: ${this.currentWeapon.damage}, мана: ${this.mana}/${this.maxMana}`);
    return true;
}
    
    draw(ctx) {
    const img = this.animator.getImage();
    if (img && img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, this.x, this.y, this.width, this.height);
    } else {
        ctx.fillStyle = 'blue';
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
    
    ctx.fillStyle = 'black';
    ctx.font = '16px Arial';
    ctx.fillText(this.name, this.x, this.y - 5);
    
    // ОТОБРАЖЕНИЕ ОРУЖИЯ В РУКАХ
    if (this.hasWeapon && this.currentWeapon && this.currentWeapon.isPickedUp) {
        // Обновляем позицию оружия перед отрисовкой
        this.currentWeapon.update(this.x, this.y, this.animator.currentDirection);
        this.currentWeapon.draw(ctx);
    }
    
    // Рисуем аптечку над игроком если она в инвентаре
    if (this.hasHealthPack && this.healthPackImageLoaded) {
        const healthPackX = this.x + 35; 
        const healthPackY = this.y + 15; 
        ctx.drawImage(this.healthPackImage, healthPackX, healthPackY, 25, 25);
    }
}
}