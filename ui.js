
const container = document.querySelector('div');
let GRID_NUM = 16;

for (let i=0; i<GRID_NUM; i++) {
    for (let j = 0; j < GRID_NUM; j++) {
        const cell = document.createElement('div');
        cell.classList.add('cell')
        cell.textContent = "-";
        container.append(cell);
        cell.classList.add('cell');
        cell.addEventListener('mouseenter', changeColor);
        // cell.addEventListener('mou')
    }
    
}
function changeColor() {
    this.style.backgroundColor = 'red';
}

