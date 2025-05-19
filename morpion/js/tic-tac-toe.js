import {applyAndRegister, reactive, startReactiveDom} from "../../reactiveLib/js/reactive.js";

let game = reactive({board: Array(9).fill(""), nextPlayer: "O", winner: undefined, roundNumber: 1}, "game");
let previousState = [{},{},{},{},{},{},{},{},{}];

game.getboard = function (i) {
    return this.board[i];
}

game.isWinner = function (P) {
    const winLines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (let line of winLines) {
        if (game.board[line[0]] === P && game.board[line[1]] === P && game.board[line[2]] === P) return true;
    }
    return false;
}

game.play = function (i) {
    if (this.winner !== undefined) return;
    if (this.board[i] !== "") return;
    Object.assign(previousState[this.roundNumber - 1], game);
    let newBoard = [...game.board];
    newBoard[i] = this.nextPlayer;
    this.board = newBoard;
    this.nextPlayer = this.nextPlayer === "O" ? "X" : "O";
    this.roundNumber++;
}

game.setWinner = function () {
    if (game.isWinner("O")) this.winner = "O"; else if (game.isWinner("X")) this.winner = "X"; else this.winner = undefined;
}

game.restart = function () {
    Object.assign(game, {
        board: Array(9).fill(""), nextPlayer: "O", roundNumber: 1
    });
}

game.round = function(i){
    Object.assign(game, previousState[i]);
}
game.backRoundButtons = function (){
    let buttons = "";
    for (let i = 0; i < this.roundNumber-1; i++) {
        buttons = buttons + `<button data-onclick="game.round(${i})">${i + 1}</button>`;
    }
    return buttons;
}


applyAndRegister(() => {
    game.setWinner()
});
startReactiveDom();
