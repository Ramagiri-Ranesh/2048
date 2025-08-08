document.addEventListener('DOMContentLoaded', () => {
    let gameBoard = Array.from({ length: 4 }, () => Array(4).fill(0)); 
    let score = 0; 
    let bestscore = 0;
    let gameOver = false;  
    let gameWon = false; 
    let gameContainer = document.querySelector(".game-board");
    let scorespan = document.querySelector("#score");
    let best = document.querySelector("#best");
    let h2 = document.querySelector('h2');
    let btn = document.querySelector('button');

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


    function updateBoardUI() {
        document.querySelectorAll('.tile').forEach(tile => {
            let row = tile.dataset.row;
            let col = tile.dataset.col;
            let value = gameBoard[row][col];
            
            // Update number
            tile.innerText = value !== 0 ? value : '';

            // Remove old xN classes
            tile.className = 'tile';

            // Add correct xN class if value > 0
            if (value > 0) {
                tile.classList.add(`x${value}`);
            }
        });
    }


   

    function moveLeft() {
        for (let row = 0; row < gameBoard.length; row++) {
            let currentRow = gameBoard[row].filter(val => val !== 0); // remove zeros
            for (let col = 0; col < currentRow.length - 1; col++) {
                if (currentRow[col] === currentRow[col + 1]) {
                    currentRow[col] *= 2;  // merge
                    score += currentRow[col]; // add merged value
                    bestscore += currentRow[col];
                    currentRow[col + 1] = 0;
                    scorespan.innerText = score;
                    
                }
            }
            currentRow = currentRow.filter(val => val !== 0); // remove zeros after merging
            while (currentRow.length < 4) currentRow.push(0); // fill remaining with 0s
            gameBoard[row] = currentRow; // update the board
        }
    }

    function moveRight() {
        for (let row = 0; row < gameBoard.length; row++) {
            let currentRow = gameBoard[row].filter(val => val !== 0).reverse();
            for (let col = 0; col < currentRow.length - 1; col++) {
                if (currentRow[col] === currentRow[col + 1]) {
                    currentRow[col] *= 2;
                    score += currentRow[col];
                    bestscore += currentRow[col];
                    currentRow[col + 1] = 0;
                    scorespan.innerText = score;
                    
                }
            }
            currentRow = currentRow.filter(val => val !== 0);
            while (currentRow.length < 4) currentRow.push(0);
            gameBoard[row] = currentRow.reverse();
        }
    }

    function moveUp() {
        for (let col = 0; col < 4; col++) {
            let column = [];
            for (let row = 0; row < 4; row++) {
                if (gameBoard[row][col] !== 0) column.push(gameBoard[row][col]);
            }
            for (let i = 0; i < column.length - 1; i++) {
                if (column[i] === column[i + 1]) {
                    column[i] *= 2;
                    score += column[i];
                    bestscore += column[i];
                    column[i + 1] = 0;
                    scorespan.innerText = score;
                    
                }
            }
            column = column.filter(val => val !== 0);
            while (column.length < 4) column.push(0);
            for (let row = 0; row < 4; row++) {
                gameBoard[row][col] = column[row];
            }
        }
    }


    function moveDown() {
        for (let col = 0; col < 4; col++) {
            let column = [];
            for (let row = 0; row < 4; row++) {
                if (gameBoard[row][col] !== 0) column.push(gameBoard[row][col]);
            }
            column.reverse();
            for (let i = 0; i < column.length - 1; i++) {
                if (column[i] === column[i + 1]) {
                    column[i] *= 2;
                    score += column[i];
                    bestscore += column[i];
                    column[i + 1] = 0;
                    scorespan.innerText = score;
                    
                }
            }
            column = column.filter(val => val !== 0);
            while (column.length < 4) column.push(0);
            column.reverse();
            for (let row = 0; row < 4; row++) {
                gameBoard[row][col] = column[row];
            }
        }
    }


    document.addEventListener("keydown", (event) => {
        let moved = false;
        if (event.code === 'ArrowUp') {
            moveUp();
            win(gameBoard);
            moved = true;
        } else if (event.code === 'ArrowDown') {
            moveDown();
            win(gameBoard);
            moved = true;
        } else if (event.code === 'ArrowLeft') {
            moveLeft();
            win(gameBoard);
            moved = true;
        } else if (event.code === 'ArrowRight') {
            moveRight();
            win(gameBoard);
            moved = true;
        }

        if (moved) {
            generateNewTile(gameBoard);
            updateBoardUI();
        }
    });


    function win(gameBoard) {
        if(gameBoard.flat().includes(2048)){
            h2.innerText = `YOU WON`;
            gameWon = true;
        }
    }
    

    function restart() {
        gameBoard = Array.from({ length: 4 }, () => Array(4).fill(0));
        initialBoard();
        score = 0;
        scorespan.innerText = score;


        h2.innerText = "";

        gameOver = false;
        gameWon = false;

        updateBoardUI();
    }

    btn.addEventListener('click',restart);



    for(let i = 0; i < gameBoard.length; i++) {
        for(let j = 0; j < gameBoard[i].length; j++) {
            let div = document.createElement('div');
            div.setAttribute('class','tile');
            let value = gameBoard[i][j];
            if (value > 0) {
                div.classList.add(`x${value}`);
            }
            div.innerText = value !== 0 ? value : '';
            div.dataset.row = i;
            div.dataset.col = j;
            gameContainer.appendChild(div);
        }
    }
});