document.addEventListener('DOMContentLoaded', () => {
    let gameBoard = Array.from({ length: 4 }, () => Array(4).fill(0)); 
    let score = 0; 
    let gameOver = false;  
    let gameWon = false; 
    let gameContainer = document.querySelector(".game-board");

    function getRandom() {
        let randomNumber = Math.random() < 0.9 ? 2 : 4;
        return randomNumber;
    }

    function random1to3() {
        let num = Math.floor(Math.random() * 4);
        return num;
    }

    function initialBoard() {
        for(let i = 0; i < 2; i++) {
            let row = random1to3();
            let col = random1to3();

            // Retry if already filled
            while (gameBoard[row][col] !== 0) {
                row = random1to3();
                col = random1to3();
            }

            gameBoard[row][col] = getRandom();
        }
    }

    initialBoard();


    function generateNewTile(gameBoard) {
        let emptyTiles = [];

        for(let i=0;i<gameBoard.length;i++){
            for(let j=0;j<gameBoard[i].length;j++){
                if(gameBoard[i][j] === 0){
                    emptyTiles.push({ row: i, col: j });
                }
            }
        }

        if(emptyTiles.length > 0){
            let randIdx = Math.floor(Math.random() * emptyTiles.length);
            let {row , col} = emptyTiles[randIdx];
            gameBoard[row][col] = getRandom();
        }

    }

    function move() {
        
    }


    for(let i = 0; i < gameBoard.length; i++) {
        for(let j = 0; j < gameBoard[i].length; j++) {
            let div = document.createElement('div');
            div.setAttribute('class','tile');
            let value = gameBoard[i][j];
            div.innerText = value !== 0 ? value : '';
            div.dataset.row = i;
            div.dataset.col = j;
            gameContainer.appendChild(div);
        }
    }
});