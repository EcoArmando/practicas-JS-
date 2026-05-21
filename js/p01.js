//declarar variables u objetos//
const parrafo = document.getElementById('parrafo');
const btnMay = document.getElementById('btnMay');
const btnMin = document.getElementById('btnMin');

var col = parrafo.style.color;
var tam = parrafo.style.fontSize;
var bcol = parrafo.style.backgroundColor;

//delcaracion de funciones//
function normal(){
        parrafo.style.color= col;
        parrafo.style.backgroundColor = bcol;
        parrafo.style.fontSize = tam;
}

function cambiar(){
        parrafo.style.color='red';
        parrafo.style.backgroundColor = 'yellow'
        parrafo.style.fontSize = '20px';

}

function mayusculas(){
        parrafo.textContent = parrafo.textContent.toLocaleUpperCase();

}

function minusculas(){
        parrafo.textContent = parrafo.textContent.toLowerCase();
        
}

//evento//
parrafo.addEventListener('mouseover', cambiar);
parrafo.addEventListener('mousedown', normal);

btnMay.addEventListener('click', mayusculas);
btnMay.addEventListener('click', minusculas);
