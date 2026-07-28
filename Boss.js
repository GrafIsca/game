class Boss extends Bot {
    constructor(x, y, width, height, animator, name) {
        super(x, y, width, height, animator, name);
        this.health = 80;
        this.maxHealth = 30;
        this.speed = 1;
        this.lastAttack = null;
        this.attackCooldown = 0;
        this.attackDelay = 90;
    }
    
    takeDamage(damage) {
        this.health -= damage;
        console.log(`Босс ${this.name} получил урон! Здоровье: ${this.health}`);
        return this.health;
    }
    
    attack1(projectilesArray, player) {
    // Снаряд 50x50 в сторону игрока
    let direction = 'right';
    let type = 'horizontal';
    
    // Определяем направление к игроку
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    
    if (Math.abs(dx) > Math.abs(dy)) {
        // Горизонтальное направление
        if (dx > 0) {
            direction = 'right';
        } else {
            direction = 'left';
        }
        type = 'horizontal';
    } else {
        // Вертикальное направление
        if (dy > 0) {
            direction = 'down';
        } else {
            direction = 'up';
        }
        type = 'vertical';
    }
    
    let projectile = new Projectile(
        this.x + this.width/2 - 25,
        this.y + this.height/2 - 25,
        direction,
        type,
        3,
        'bot'
    );
    projectile.width = 90;
    projectile.height = 90;
    projectilesArray.push(projectile);
    console.log("Босс атакует: большой снаряд в сторону игрока!");
}
    
    attack2(projectilesArray) {
        // 8 снарядов во все стороны
        const directions = ['up', 'down', 'left', 'right'];
        
        for (let i = 0; i < directions.length; i++) {
            let projectile = new Projectile(
                this.x + this.width/2 - 5,
                this.y + this.height/2 - 5,
                directions[i],
                'horizontal',
                2,
                'bot'
            );
            projectilesArray.push(projectile);
            
            let projectile2 = new Projectile(
                this.x + this.width/2 - 5,
                this.y + this.height/2 - 5,
                directions[i],
                'vertical',
                2,
                'bot'
            );
            projectilesArray.push(projectile2);
        }
        console.log("Босс атакует: 8 снарядов!");
    }
    
    attack3(projectilesArray) {
        // 4 снаряда 30x30 в случайных местах
        const positions = [
            { x: this.x - 100, y: this.y - 100 },
            { x: this.x + this.width + 50, y: this.y - 100 },
            { x: this.x - 100, y: this.y + this.height + 50 },
            { x: this.x + this.width + 50, y: this.y + this.height + 50 },
            { x: this.x + this.width/2 - 50, y: this.y - 150 },
            { x: this.x + this.width/2 - 50, y: this.y + this.height + 100 },
            { x: this.x - 150, y: this.y + this.height/2 - 50 },
            { x: this.x + this.width + 100, y: this.y + this.height/2 - 50 }
        ];
        
        // Выбираем 4 случайные позиции
        const shuffled = [...positions];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        
        for (let i = 0; i < 4; i++) {
            const pos = shuffled[i];
            const directions = ['up', 'down', 'left', 'right'];
            const randomDir = directions[Math.floor(Math.random() * directions.length)];
            let type = (randomDir === 'up' || randomDir === 'down') ? 'vertical' : 'horizontal';
            
            let projectile = new Projectile(
                pos.x,
                pos.y,
                randomDir,
                type,
                2,
                'bot'
            );
            projectile.width = 30;
            projectile.height = 30;
            projectilesArray.push(projectile);
        }
        
    }


    canSeePlayer(player, gameObjects) {
    // Без ограничения по дальности для босса
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    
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

    
    update(gameObjects, player, projectilesArray) {
        if (this.attackCooldown > 0) {
            this.attackCooldown--;
        }
        
        // Движение босса (медленное)
        this.directionChangeTimer++;
        if (this.directionChangeTimer >= 180) {
            this.changeDirection();
            this.directionChangeTimer = 0;
        }
        
        this.tryMove(gameObjects);
        this.animator.update(this.dx, this.dy);
        
        // Атака
        if (this.attackCooldown <= 0 && this.canSeePlayer(player, gameObjects)) {
            let availableAttacks = [1, 2, 3].filter(a => a !== this.lastAttack);
            let chosenAttack = availableAttacks[Math.floor(Math.random() * availableAttacks.length)];
            
            if (chosenAttack === 1) {
                 this.attack1(projectilesArray, player);
            } else if (chosenAttack === 2) {
                this.attack2(projectilesArray);
            } else if (chosenAttack === 3) {
                this.attack3(projectilesArray);
            }
            
            this.lastAttack = chosenAttack;
            this.attackCooldown = this.attackDelay;
        }
    }
}