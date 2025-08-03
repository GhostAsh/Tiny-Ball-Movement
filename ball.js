/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

const ball = document.getElementById('ball');
document.addEventListener('keydown', handleKeyPress);

let position = 1;
let positionTwo = 1;

function handleKeyPress(e) {
    if (e.code === 'ArrowLeft') {
        position = position - 10;
    }
    if (e.code === 'ArrowRight') {
        position = position + 10;
    }
    if (e.code === 'ArrowUp') {
        positionTwo -= 10;
    }
    if (e.code === 'ArrowDown') {
        positionTwo += 10;
    }
    if (position < 0) {
        position = 0;
    }
    if (positionTwo < 0) {
        positionTwo = 0;
    }
    refresh();
}

function refresh() {
    ball.style.left = position + 'px';
    ball.style.top = positionTwo + 'px';
}
