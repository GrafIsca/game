// Уровень 2
class Level2 {
    constructor() {
        this.id = 2;
        this.name = "Каменная крепость";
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
        
        // Лабиринт из стен
        for (let i = 0; i < 5; i++) {
            createObject(200 + i * 100, 200, 50, 50, 'спрайты/кирпичная стена.png', false);
            createObject(200 + i * 100, 500, 50, 50, 'спрайты/кирпичная стена.png', false);
        }
        
        for (let i = 0; i < 4; i++) {
            createObject(300, 250 + i * 100, 50, 50, 'спрайты/кирпичная стена.png', false);
            createObject(800, 250 + i * 100, 50, 50, 'спрайты/кирпичная стена.png', false);
        }
        
        // Центральная стена
        createObject(550, 300, 100, 100, 'спрайты/кирпичная стена.png', false);
         this.createGrass(gameObjects, createObject);
    }
    
    createBots(bots, Bot, botAnimator) {
        bots.push(new Bot(550, 500, 40, 34, botAnimator, 'Bot1'));
        bots.push(new Bot(700, 300, 40, 34, botAnimator, 'Bot2'));
        bots.push(new Bot(350, 500, 40, 34, botAnimator, 'Bot3'));
        bots.push(new Bot(850, 200, 40, 34, botAnimator, 'Bot4'));
        bots.push(new Bot(650, 200, 40, 34, botAnimator, 'Bot5'));
        bots.push(new Bot(400, 400, 40, 34, botAnimator, 'Bot6'));
        return bots;
    }

    createTraps(traps, Trap) {
    // Добавляем несколько ловушек на карту
    traps.push(new Trap(400, 300, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
    traps.push(new Trap(600, 500, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
    traps.push(new Trap(800, 200, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
}
    
        getPlayerStartPosition() {
        return { x: 100, y: 100 };
    }б
    getBlasterPosition() {
    return { x: 700, y: 300 };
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