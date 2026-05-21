//declarar objetos y variables//

const parrafo = document.getElementById('parrafo');
const btnAumentar = document.getElementById('btnAumentar');
const btnDisminuir = document.getElementById('btnDisminuir');
const btnRestaurar = document.getElementById('btnRestaurar');

//declarar una variable global//

var contador = 0;

//funciones//

    function aumentar(){
        ++contador;
        parrafo.textContent=contador;
    }

    function disminuir(){
        --contador;
        parrafo.textContent=contador;
    }

    function restaurar(){
        contador = 0;
        parrafo.textContent=contador;
    }

//eventos

    btnAumentar.addEventListener('click',aumentar);
    btnDisminuir.addEventListener('click',disminuir);
    btnRestaurar.addEventListener('click',restaurar);
