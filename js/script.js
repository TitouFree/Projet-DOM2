document.addEventListener ("DOMContentLoaded", function (){ 
let colorBoxxx = document.getElementById('color-box');
let btnColorBox = document.getElementById('change-color-btn') 

function getRandomColor(){
let color = "#";
let arrHexa =["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F"]
for (let i = 0; i < 6; i++) { 
let colorHasard = Math.floor(Math.random()*16)
color += arrHexa[colorHasard]
}
return color;
}
btnColorBox.onclick = function (){ 
colorBoxxx.style.backgroundColor = getRandomColor();
}
}
)
