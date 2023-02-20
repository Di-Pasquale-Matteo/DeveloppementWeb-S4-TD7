let game = reactive({board:Array(9).fill(""), nextPlayer: "O", winner:undefined, roundNumber:0});

const winLines = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
function isWinner(P){
  for(let line of winLines){
    if(game.board[line[0]] === P && game.board[line[1]] === P && game.board[line[2]] === P)
      return true;
  }
  return false;
}

function play(i){
}

function restart(){
}

startReactiveDom();
