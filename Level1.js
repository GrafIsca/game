// Уровень 1
class Level1 {
    constructor() {
        this.id = 1;
        this.name = "Лесная опушка";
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
        
        // Внутренние стены
        createObject(200, 200, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(250, 200, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(200, 250, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(250, 250, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(900, 450, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(900, 400, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(950, 450, 50, 50, 'спрайты/кирпичная стена.png', false);
        createObject(950, 400, 50, 50, 'спрайты/кирпичная стена.png', false);
        
         this.createGrass(gameObjects, createObject);
    }


    createTraps(traps, Trap) {
    // Добавляем несколько ловушек на карту
    traps.push(new Trap(400, 300, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
    traps.push(new Trap(600, 500, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
    traps.push(new Trap(800, 200, 50, 50, 'спрайты/ловушка активна.png', 'спрайты/ловушка не активна.png'));
}
    
    createBots(bots, Bot, botAnimator) {
        bots.push(new Bot(500, 500, 40, 34, botAnimator, 'Bot1'));
        bots.push(new Bot(700, 300, 40, 34, botAnimator, 'Bot2'));
        bots.push(new Bot(300, 550, 40, 34, botAnimator, 'Bot3'));
        bots.push(new Bot(850, 200, 40, 34, botAnimator, 'Bot4'));
        return bots;
    }
    
       getPlayerStartPosition() {
        return { x: 100, y: 100 };
    }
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