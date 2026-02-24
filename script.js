//   Função em que o bloco é reutilizável   //

function nomeDaFuncao (parametro1, parametro2) {
return resultado;
}




//   EXEMPLO   01   //

function somar  (a, b){
    return a + b;
}
somar (2, 3);
console.log (somar (2,3));



//   EXEMPLO   02    //

function realParaDolar (valorReal, cotacao){
    return valorReal / cotacao
}
console.log(realParaDolar(20, 5.17) .toFixed(2))



//   EXEMPLO   03    //

function calcularAumento (salario){
    return salario + (salario * 0.25)
}
console.log (calcularAumento(10000))



// Código que vai se repetir (FOR)
    //  inicio --> onde começa
   // condição --> até quando repete
  //  incremento --> como o valor mudrá a cada movimento 

//for (InputDeviceInfo, condição, incremento){


for (let i = 1;  i <= 5; i++ ){
    console.log(i)
}


function contar(){
    for (let i = 1; i <= 10; i++){
        console.log(i)
    }
}
contar();