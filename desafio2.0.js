function WR(vitoria, derrota){
     return vitoria - derrota  
}
let vitoria = WR(90, 20)
let rank = WR()
if(vitoria <= 10){
    rank = "ferro"
}else if(vitoria >= 11 && vitoria <= 20){
    rank = "bronze"
}else if(vitoria >=21 && vitoria <=50){
    rank = "prata"
}else if(vitoria >=51 && vitoria <=80){
    rank = "ouro"
}else if(vitoria >=81 && vitoria <=90){
    rank = "diamante"
}else if(vitoria >=91 && vitoria <=100){
    rank = "lendario"
}else{
    rank = "imortal"
}
console.log("O herói tem o total de vitoria de " + vitoria, "e está no nivel " + rank )