const cells = document.querySelectorAll('.cell');
let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
cells.forEach(cell => cell.addEventListener('click', handleClick));

function handleClick(e) {
  const i = e.target.dataset.index;
  board[i] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}