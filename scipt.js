let mostrar = document.getElementById('texto q muda');
let integrantesG1 = 0;
let integrantesG2 = 0;
let integrantesG3 = 0;
let integrantesG4 = 0;

function butao() {
let min = 1;
let max = 100;
let dif = max - min;
let aleatorio = Math.random();

    if (aleatorio == 1);{
    integrantesG1++; }

    if (aleatorio == 2);{
    integrantesG2++;}

    if (aleatorio == 3);{
    integrantesG3++;}

    if (aleatorio == 4);{
    integrantesG4++;}


    if (integrantesG1 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 1 é o vencedor! </p>`
    }  
    if (integrantesG2 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 2 é o vencedor! </p>`
    }

     if (integrantesG3 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 3 é o vencedor! </p>`
    }
      if (integrantesG4 >= 10 ) {
        mostrar.innerHTML = `<p> O grupo 4 é o vencedor! </p>`
    }
}