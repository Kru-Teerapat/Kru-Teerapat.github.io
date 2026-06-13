// game.js - Logic for Educational Games

const gameItems = [
    { id: "item1", text: "ตอกไข่ใส่ชาม", correctStep: 1 },
    { id: "item2", text: "ใส่เครื่องปรุงแล้วตีให้เข้ากัน", correctStep: 2 },
    { id: "item3", text: "ตั้งกระทะ รอน้ำมันร้อน", correctStep: 3 },
    { id: "item4", text: "เทไข่ลงไปทอดจนสุก", correctStep: 4 },
    { id: "item5", text: "ตักใส่จาน", correctStep: 5 }
];

let placedItems = 0;

function openGame(gameId) {
    if (gameId === 'dragdrop') {
        document.getElementById('game-menu').style.display = 'none';
        document.getElementById('game-area').style.display = 'block';
        initDragDropGame();
    }
}

function closeGame() {
    document.getElementById('game-menu').style.display = 'block';
    document.getElementById('game-area').style.display = 'none';
    
    // Reset Game state
    document.getElementById('check-game-btn').style.display = 'none';
    document.getElementById('game-feedback').innerText = '';
    placedItems = 0;
}

function initDragDropGame() {
    const dragContainer = document.getElementById('draggable-items');
    dragContainer.innerHTML = '<h3>ขั้นตอนที่สลับกันอยู่</h3>';
    
    // Shuffle items
    const shuffled = [...gameItems].sort(() => Math.random() - 0.5);
    
    shuffled.forEach(item => {
        const div = document.createElement('div');
        div.className = 'drag-item';
        div.draggable = true;
        div.id = item.id;
        div.innerText = item.text;
        div.dataset.correctStep = item.correctStep;
        
        div.addEventListener('dragstart', dragStart);
        div.addEventListener('dragend', dragEnd);
        
        dragContainer.appendChild(div);
    });
    
    // Setup Drop Zones
    const dropZones = document.querySelectorAll('.drop-zone');
    dropZones.forEach(zone => {
        zone.innerHTML = `วางขั้นตอนที่ ${zone.dataset.step} ที่นี่`;
        zone.classList.remove('filled');
        zone.addEventListener('dragover', dragOver);
        zone.addEventListener('dragenter', dragEnter);
        zone.addEventListener('dragleave', dragLeave);
        zone.addEventListener('drop', drop);
    });
}

let draggedItem = null;

function dragStart(e) {
    draggedItem = this;
    setTimeout(() => this.style.display = 'none', 0);
}

function dragEnd(e) {
    this.style.display = 'block';
    draggedItem = null;
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
    this.classList.add('drag-over');
}

function dragLeave(e) {
    this.classList.remove('drag-over');
}

function drop(e) {
    this.classList.remove('drag-over');
    
    // If zone already has an item, return it to container
    if (this.children.length > 0) {
        const existingItem = this.children[0];
        document.getElementById('draggable-items').appendChild(existingItem);
        placedItems--;
    }
    
    if (draggedItem) {
        this.innerHTML = '';
        this.appendChild(draggedItem);
        this.classList.add('filled');
        placedItems++;
        
        checkAllPlaced();
    }
}

function checkAllPlaced() {
    if (placedItems === gameItems.length) {
        document.getElementById('check-game-btn').style.display = 'inline-block';
    } else {
        document.getElementById('check-game-btn').style.display = 'none';
    }
}

function checkGame() {
    let isCorrect = true;
    const dropZones = document.querySelectorAll('.drop-zone');
    
    dropZones.forEach(zone => {
        const item = zone.children[0];
        if (item) {
            const expectedStep = zone.dataset.step;
            const itemStep = item.dataset.correctStep;
            
            if (expectedStep !== itemStep) {
                isCorrect = false;
                item.style.borderLeftColor = 'var(--error)';
            } else {
                item.style.borderLeftColor = 'var(--success)';
            }
        }
    });
    
    const feedback = document.getElementById('game-feedback');
    if (isCorrect) {
        feedback.innerHTML = '<span style="color: var(--success);"><i class="fa-solid fa-medal"></i> ยอดเยี่ยมมาก! คุณเรียงลำดับถูกต้องทั้งหมด รับโบนัส 100 XP!</span>';
        addXP(100);
        document.getElementById('check-game-btn').style.display = 'none';
    } else {
        feedback.innerHTML = '<span style="color: var(--error);"><i class="fa-solid fa-circle-xmark"></i> ยังมีบางขั้นตอนไม่ถูกต้อง ลองจัดเรียงใหม่นะ</span>';
    }
}
