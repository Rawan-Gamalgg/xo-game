const cells = document.querySelectorAll('.cell');
let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;
const statusEl = document.getElementById('status');
const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

cells.forEach(cell => cell.addEventListener('click', handleClick));
function handleClick(e) {
    const i = e.target.dataset.index;
    if (board[i] !== '' || gameOver) return;
    board[i] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase());
    const line = checkWinner();
    if (line) {
        gameOver = true;
        statusEl.textContent = currentPlayer + ' wins!';
            line.forEach(i => cells[i].classList.add('win'));
        return;
    }
      if (!board.includes('')) {
    gameOver = true;
    statusEl.textContent = "It's a draw!";
    return;
  }
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusEl.textContent = 'Turn: ' + currentPlayer;
}
function checkWinner() {
    for (const [a, b, c] of wins) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) return [a, b, c];
    }
    return null;
}