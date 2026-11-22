"use strict"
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
return board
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
let board = gameboard()

let players = [{
name:"player 1",
value: "X"
},{
name:"player 2",
value: "O"
}]

let activeplayer = players[0]
const showActPlayer = function(){
    console.log(`active ${activeplayer.name} val ${activeplayer.value}`)
}

const switchActPlayer = function(){
     activeplayer = (activeplayer == players[0] ? players[1]: players[0])
}
const print = function(){
    let filterboard = board.map((val)=>{
    return val.map((cell)=>{
        return cell[0].value = cell[0].value
    })
})
console.log("")
console.log(...filterboard[0])
console.log(...filterboard[1])
console.log(...filterboard[2])
console.log("")
}
let draw = 0
const move = function makemove(column,row){
    
    if(column>2 || row>2){
        console.log("такой ячейки нет")
        return
    }
    if(board[row][column][0].value!="-" ){
        console.log("cell occupied, please try your move again")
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
    
    print()
    if(boolWin){
        console.log(`${activeplayer.name} - win`)
        return
    }
    if(draw==9){
        console.log(`draw`)
        return
    }
    switchActPlayer()
}


return {move,print,showActPlayer}
}

let game = gamelogic()
