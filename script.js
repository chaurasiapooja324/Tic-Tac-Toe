let turn ='O';
let total_turn=0;

let winner=[
    [0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
];
const board_array=new Array(9).fill('E');

function checkWinner(){
    for( let [index0,index1,index2] of winner){// i poora array ko ek sath utha ke le aaega islie usko destructure karna padega
if(board_array[index0]!='E'&& board_array[index0]===board_array[index1]&&board_array[index1]===board_array[index2])
return 1;

    }
    return 0;

}

const printer=(event)=>{
const element=event.target;
if(board_array[element.id]==="E"){
    total_turn++;
//jaha par already likha huanwhapar change nhi hona vhahiye
if(turn==='O'){
    element.innerHTML="O";
    board_array[element.id]="O";
    if(checkWinner()){
        document.getElementById('winningMessage').innerHTML="Winner is O"
        board.removeEventListener("click",printer)//taki winner banne ke baad bhi game continue na ho.
        return;
    }
    turn= "X";
    
}
else{
    element.innerHTML='X';
     board_array[element.id]="X";
      if(checkWinner()){
         document.getElementById('winningMessage').innerHTML="Winner is X"
         board.removeEventListener("click",printer)
         return;
    }
    turn="O";
}
if(total_turn===9){
     document.getElementById('winningMessage').innerHTML="Match is Draw."
}
}
}

const board=document.querySelector('.board');
board.addEventListener('click',printer);
const restart=document.getElementById("restartbutton");
restart.addEventListener('click',()=>{
    const cell=document.getElementsByClassName('cell');
    Array.from(cell).forEach((value)=>{
        value.innerHTML=""
    })
    turn="0";
    total_turn=0;
    board_array=new Araay(9).fill('E');
    board.addEventListener('click',printer);// taki dubara listen kar sake.
             document.getElementById('winningMessage').innerHTML=""//taki phle se winner printed na aaye
})