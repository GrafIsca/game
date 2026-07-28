// Уровень 3
class Level3 {
    constructor() {
        this.id = 3;
        this.name = "Финальная битва";
    }
    
    createWalls(gameObjects, createObject) {
         // Стены сверху
        for (let i = 0; i <= 21; i++) {
            createObject(50 + i * 50, 50, 50, 50, 'спрайты/кирпичная стена.png', false);
        }
        
        // Стены снизу
        for (let i = 0; i <= 21; i++) {
            createObject(50 + i * 50, 600, 50, 50, 'спрайты/кирпичная стена.png', false);
        }
        
        // Стены слева
        for (let i = 1; i <= 10; i++) {
            createObject(50, 50 + i * 50, 50, 50, 'спрайты/кирпичная стена.png', false);
        }
        
        // Стены справа
        for (let i = 1; i <= 10; i++) {
            createObject(1100, 50 + i * 50, 50, 50, 'спрайты/кирпичная стена.png', false);
        }
        
        
        
        // Укрытия
        createObject(250, 300, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(250, 350, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(900, 300, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(900, 350, 50, 50, 'спрайты/кирпичная стена.png', false);
        this.createGrass(gameObjects, createObject);
    }

    createTraps(traps, Trap) {
    // Добавляем несколько ловушек на карту
    traps.push(new Trap(400, 300, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
    traps.push(new Trap(600, 500, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
    traps.push(new Trap(800, 200, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
}

    getBlasterPosition() {
    return { x: 700, y: 300 };
}
    
    createBots(bots, Bot, botAnimator) {
        // Только босс
        const bossAnimator = botAnimator;
        const boss = new Boss(550, 300, 90, 75, bossAnimator, 'BOSS');
        bots.push(boss);
        return bots;
    }
    
        getPlayerStartPosition() {
        return { x: 100, y: 100 };
    }
    
    getWeaponPosition() {
        return { x: 400, y: 300 };
    }
    
    getHealthPackPosition() {
        return { x: 600, y: 400 };
    }
    createGrass(gameObjects, createObject) {
    // Заполняем травой всё пространство внутри границ
    // Границы: x от 100 до 1100, y от 100 до 600
    for (let x = 100; x < 1100; x += 50) {
        for (let y = 100; y < 600; y += 50) {
            // Проверяем, нет ли уже стены в этой позиции
            let hasWall = false;
            for (let obj of gameObjects) {
                if (obj.x === x && obj.y === y && !obj.isPassable) {
                    hasWall = true;
                    break;
                }
            }
            if (!hasWall) {
                createObject(x, y, 50, 50, 'спрайты/трова.png', true);
            }
        }
    }
}
}