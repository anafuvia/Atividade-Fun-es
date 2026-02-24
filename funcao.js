//   EXERCICIO   01   //

function dobro  (a){
    return a * 2
}
console.log (dobro(3));



//   EXERCICIO   02    //

function triplo  (a){
    return a * 3
}
console.log (triplo(5));



//   EXERCICIO   03    //

function somar  (a, b){
    return a + b;
}
console.log (somar (4,6));



//   EXERCICIO   04    //

function multiplicar (a, b){
    return a * b;
}
console.log (multiplicar (2,8));



//   EXERCICIO   05    //

function realParaDolar (valorReal, cotacao){
    return valorReal / cotacao
}
console.log(realParaDolar(20, 5.17) .toFixed(2))



//   EXERCICIO   06    //

function dolarParaReal (valorDolar, cotacao){
    return valorDolar / cotacao
}
console.log(dolarParaReal(20, 0.19) .toFixed(2))



//   EXERCICIO   07    //

function calcularAumento (salario){
    return salario + (salario * 0.10)
}
console.log (calcularAumento(1500))



//   EXERCICIO   08    //

function parOuImpar (numero){
   if (numero % 2 == 0){
    return "par";
}
else{
    return "impar";
}
}
 console.log (parOuImpar(3))



//   EXERCICIO   09    //

function contar(){
    for (let i = 1; i <= 10; i++){
        console.log(i)
    }
}
contar();



//   EXERCICIO  10    //

function ate (numero){
    for (let i = 0; i <= 5; i++){
        console.log(i)
    }
}
ate();



//   EXERCICIO  11    //

function somarAte (){
    let acumula = 0;
    for (let i = 0; i <= 10; i++){
        acumula += i;
    }
    return acumula;
}
console.log(somarAte());



//   EXERCICIO  12    //

function paresSoma (n){
    let acumula1 = 0;
    for (let i = 0; i <= n; i++){
        if ( i % 2 === 0){
            
            acumula1 ++;
        }
        
    }
   return (acumula1)
}
console.log(paresSoma(10));



//   EXERCICIO  13    //

function tabuada(numero0) {
    for (let i = 1; i <= 10; i++) {
        let resultado = numero0 * i;
        console.log(numero0 + " x " + i + " = " + resultado);
    }
}


tabuada(8);



//   EXERCICIO  14    //

function contarr(){
     for (let i = 10; i >= 1; i--) {
    console.log(i);
  }
}

contarr();




//   EXERCICIO  15    //

function achar(){
     for (let i = 1; i <= 28; i++) {
        if(i === 27){
            console.log(i);
        }
           
   
  }
}
achar();



//   EXERCICIO  16    //

function somaParEImpar(){
    let som = 0
    let par = 0
     for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) { 
            som += i
            console.log(som);
            par++
        }
  }
}

somaParEImpar();



//   EXERCICIO  17    //

contaImpar();

function contaImpar (l){
    let acumula2 = 0;
    for (let i = 0; i <= l; i++){
        if ( i % 2 === 1){
            
            acumula2 ++;
        }
        
    }
   return (acumula2)
}
console.log(contaImpar(10));



//   EXERCICIO  18    //

function media(p, l){
    return (p + l) / 2
}

console.log(media(8, 8));



//   EXERCICIO  19    //

function calcularQuadrado(numero) {
    return numero * numero;
}

console.log(calcularQuadrado(4)); 