let nomeHeroi = "Rodolfo";
let xp = 1000;
let nivel;

if(xp<=1000){
    nivel = "Ferro";
}
else if(2001>xp && xp>1000){
    nivel = "Bronze";
}
else if(5001>xp && xp>2000){
    nivel = "Prata";
}
else if(7001>xp && xp>5000){
    nivel = "Ouro";
}
else if(8001>xp && xp>7000){
    nivel = "Platina";
}
else if(9001>xp && xp>8000){
    nivel = "Ascendente";
}
else if(10001>xp && xp>9000){
    nivel = "Imortal";
}
else{
    nivel = "Radiante";
}


console.log("O Herói de nome " + nomeHeroi + " está no nível de " +nivel)