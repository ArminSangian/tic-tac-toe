
const cells = document.querySelectorAll(".cell");
const restartBtn = document.querySelector('.restart'); 
let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameactive = true; 
const win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];
function checkwin() {
    for (let i = 0; i < win.length; i++) {
        const [a , b, c] = win[i];
        if(board[a] && board[a] === board[b] && board[a] === board[c]){
             gameactive= false
             setTimeout(() => alert(`${board[a]} برنده است`), 100);
        return
        }
        
    }
    if(!board.includes('')){
       gameactive=false
       setTimeout(() => alert("بازی مساوی شد"), 100);
    }
    
}
function handleClick(e){
    const index = e.target.dataset.index;
    if (!gameactive || board[index]) return;
    board[index] = currentPlayer;  /*update array */
    e.target.textContent = currentPlayer; /*update html */
    if(currentPlayer === 'X'){
        e.target.classList.add('x');
    } else {
        e.target.classList.add('o');
    }
    checkwin();
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

}
cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', () => {
    board = ['', '', '', '', '', '', '', '', ''];
    gameactive = true;
    currentPlayer = 'X';
    cells.forEach(c => (c.textContent = ''));
});
































