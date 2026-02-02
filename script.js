
let boton1 = document.querySelector('#container1');
boton1.addEventListener('click',primeraFuncion);

let boton2 = document.querySelector('#container1');
boton2.addEventListener('contextmenu',segundaFuncion);

let boton3 = document.querySelector('#container1');
boton3.addEventListener('mouseover',terceraFuncion);

let btnElemento = document.querySelector('#elementos');
btnElemento.addEventListener('click',crearElementos);

let teclado = document.addEventListener('keydown',funcionTeclado)

span1 = document.querySelector('#span1');
span2 = document.querySelector('#span2');
span3 = document.querySelector('#span3');
span4 = document.querySelector('#span4');
span5 = document.querySelector('#span5');
span6 = document.querySelector('#span6');

let contador1 = 0;
let contador2 = 0 ;
let contador3 = 0;
let contadorTeclado = 0;
let contadorG = 0;
let contadorElementos = 0;

function primeraFuncion() {
    contador1++;
    span1.innerHTML = contador1;
}

function segundaFuncion(event) {
    event.preventDefault();
    
    contador2++;
    span2.innerHTML = contador2;
}

function terceraFuncion() {
    contador3++;
    span3.innerHTML = contador3;
}

function funcionTeclado(event) {
    contadorTeclado++;
    span4.innerHTML = contadorTeclado;

    if (event.key == 'g' || event.key == 'G') {
        contadorG++;
        span6.innerHTML = contadorG;
    }
    
    span5.innerHTML = event.key;

    
}

function crearElementos() {
    let elementos = document.createElement('li');
    contadorElementos++;
    elementos.innerHTML = `Este es el elemento ${contadorElementos}`;
    elementos.addEventListener('click',crearElementos);


}