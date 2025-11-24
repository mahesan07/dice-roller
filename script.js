function clickon(){
    var diceInp=Number(document.getElementById("inp").value);
    var diceNum=document.getElementById("dice-num");
    var diceImg=document.getElementById("dice-container");
    var diceVal=[];
    var dicePic=[];
    for(var i=0;i<diceInp;i++){
        var tem=Math.floor((Math.random()*6))+1;
        diceVal.push(tem);
        dicePic.push(`<img src="asserts/dice-${tem}.png" style="width:50px;">`);
    }
    diceNum.textContent=diceVal.join(', ');
    diceImg.innerHTML = dicePic.join(" ");
}