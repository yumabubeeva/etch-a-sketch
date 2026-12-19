const container = document.querySelector('.container');
let gridNum = 16;
const CONTAINER_WIDTH = container.clientWidth;
console.log(CONTAINER_WIDTH);
createGrid(gridNum);
const gridNumBtn = document.querySelector('button');
gridNumBtn.addEventListener('click', askGridNumber);

function createGrid(gridNum) {

    for (let i=0; i<gridNum; i++) {
    for (let j = 0; j < gridNum; j++) {
        const cell = document.createElement('div');
        cell.style.width = `${CONTAINER_WIDTH / gridNum}px`;
        cell.classList.add('cell');
        container.append(cell);
        cell.addEventListener('mouseenter', changeColor);
    }
    
}
}

function changeColor() {
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    this.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}


function askGridNumber(){
    gridNum = prompt('how many cells in line you want');
    if (gridNum === null) {
    return; }
    if (gridNum > 100) alert('Too much');
    else if (gridNum>0){

    removeGrid();
    createGrid(gridNum);
    }
    else { alert('Please enter a valid number');
}
   
}
function removeGrid(){
    container.replaceChildren();
}