let botonSuma = document.querySelector(".boton");
let incremento = document.querySelector(".incremento");

botonSuma.addEventListener("click", function(){
    let suma = parseInt(incremento.innerHTML);
    incremento.innerHTML= suma + 1;
})


let botonPrimero = document.querySelector(".primero-boton");
let primeroIncremento = document.querySelector(".primero-incremento");

botonPrimero.addEventListener("click", function(){
    let sum = parseInt(primeroIncremento.innerHTML);
    primeroIncremento.innerHTML= sum + 1;
});


let botonSegundo = document.querySelector(".segundo-boton");
let segundoIncremento = document.querySelector(".segundo-incremento");

botonSegundo.addEventListener("click", function(){
    let sum = parseInt(segundoIncremento.innerHTML);
    segundoIncremento.innerHTML= sum + 1;
})




let botonTercero = document.querySelector(".tercero-boton");
let terceroIncremento = document.querySelector(".tercero-incremento");

botonTercero.addEventListener("click", function(){
    let sum = parseInt(terceroIncremento.innerHTML);
    terceroIncremento.innerHTML= sum + 1;
})

