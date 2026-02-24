let curretnplayer="X"
const arr=Array(9).fill(null)

function checkwinner(){
    if(
        (arr[0] != null && arr[0]==arr[1] && arr[1]==arr[2]) ||
        (arr[3] != null &&arr[3]==arr[4] && arr[4]==arr[5]) ||
        (arr[6] != null && arr[6]==arr[7] && arr[7]==arr[8]) ||

        (arr[0] != null && arr[0]==arr[3] && arr[3]==arr[6]) ||
        (arr[1] != null && arr[1]==arr[4] && arr[4]==arr[7]) ||
        (arr[2] != null && arr[2]==arr[5] && arr[5]==arr[8]) ||

        (arr[0] != null && arr[0]==arr[4] && arr[4]==arr[8]) ||
        (arr[2] != null && arr[2]==arr[4] && arr[4]==arr[6]) 
    ) {
        document.write(`Winner is ${curretnplayer}`)
    }
    if(!arr.some((e) => e==null)){
        document.write(`Draw!!`)

    }
}

function handleclick(el){
    const num=Number(el.id)
    if(arr[num] !=null) return
    arr[num]=curretnplayer
    el.innerText=curretnplayer
    checkwinner()
    curretnplayer= curretnplayer==="X"?"0":"X"
   
}