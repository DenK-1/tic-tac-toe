"use strict"
;(()=>{

const reset = document.querySelector(".reset")
reset.addEventListener("click",screenController)

function gameboard(){
const board = []
let cellnum = 0
    for(let i=0;i<3;i++){
        board[i]=[]
        for(let j=0;j<3;j++){
            board[i].push([gamecell()])
            board[i][j][0].cell = ++cellnum
        }
    }

const getBoard = () => board;
return {getBoard}
}

function gamecell(){
    let cells = {
        player:"",
        value:"-",
        cell:""
    }
return cells
}

function gamelogic(){
let board = gameboard().getBoard()
const getBoard = () => board;
let players = [{
name:"Player 1",
value: "X"
},{
name:"Player 2",
value: "O"
}]

let activeplayer = players[0]
const showActPlayer = function(){
    return `${activeplayer.name} turn`
}
const setPlayersName = function(pl1,pl2){
    players[0].name = String(pl1)
    players[1].name = String(pl2)
}
const switchActPlayer = function(){
     activeplayer = (activeplayer == players[0] ? players[1]: players[0])
}
/* const print = function(){
    let filterboard = board.map((val)=>{
    return val.map((cell)=>{
        return cell[0].value = cell[0].value
    })
})

} */

let draw = 0
const move = function makemove(column,row){
    
/*     if(column>2 || row>2){
        console.log("такой ячейки нет")
        return
    } */
    
    if(board[row][column][0].value!="-" ){
        
        return
    }
    board[row][column][0].player = activeplayer.name
    board[row][column][0].value = activeplayer.value
    draw++
    let arrPlayerSteps = board.reduce((sum,redval)=>{
        redval.forEach((eachval)=>{
            if(eachval[0].value==activeplayer.value)sum.push(eachval[0].cell)
        })
        return sum
    },[])
    const maswin = [[1,2,3],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[1,5,9],[7,5,3]]
    let boolWin = maswin.some((massome)=>massome.every((masev)=>arrPlayerSteps.includes(masev)))
    
    if(boolWin){
        return `${activeplayer.name}`
    }
    if(draw==9){
        return `draw`
    }
    switchActPlayer()
}


return {move,showActPlayer,getBoard,setPlayersName}
}

function screenController(){
const game = gamelogic()
let board = game.getBoard()
const borderDiv = document.querySelector(".board")
const playerDiv = document.querySelector(".player")
const inputNamePlayer1 = document.querySelector(".inputplayer1")
const inputNamePlayer2 = document.querySelector(".inputplayer2")
game.setPlayersName(inputNamePlayer1.value,inputNamePlayer2.value)


inputNamePlayer1.readOnly = true
inputNamePlayer2.readOnly = true
playerDiv.innerText = game.showActPlayer()
const updateScreen = function(){
    
        board.forEach((row,rind)=>{
            row.forEach((column,cind)=>{
                let btn = document.createElement("button")
                btn.classList.add("btn")
                btn.dataset.row = rind
                btn.dataset.col = cind
                btn.value =column[0].value
                btn.innerText = column[0].value
                borderDiv.append(btn)
            })
        })
}
borderDiv.replaceChildren()
updateScreen()

function buttonClick(event){
 if(event.target.tagName!="BUTTON")return
    
    //game.move(event.target.dataset.column,event.target.dataset.row)
    let end = game.move(event.target.dataset.col,event.target.dataset.row)
    borderDiv.replaceChildren()
    updateScreen()
    if(end){
        borderDiv.insertAdjacentHTML("afterbegin",`<div class='opacity'></div>`)
        if(end=="draw"){
            borderDiv.insertAdjacentHTML("afterbegin",`<span class='winner'>DRAW</span>`)
        }else{
            borderDiv.insertAdjacentHTML("afterbegin",`<span class='winner'>${end} WINNER</span>`)
        }
        
        /* playerDiv.innerText = `${end}` */
        borderDiv.removeEventListener("click",buttonClick)
    }else{
    playerDiv.innerText = game.showActPlayer()
    }
}

borderDiv.addEventListener("click",buttonClick)

}


})()
