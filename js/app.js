
// PASO1. Mapear los objetos (elementos) del HTML

// controles de formulario (value)
const NUM_A = document.getElementById("numeroa");
const NUM_B = document.getElementById("numerob");
//parrafos (innerHTML)
const SUMA = document.getElementById("suma");
const RESTA = document.getElementById("resta");
const MULT = document.getElementById("multiplicacion");
const DIVI = document.getElementById("division");

 function calcular() {
     let res_suma = parseInt(NUM_A.value) + parseInt(NUM_B.value);
     SUMA.innerHTML = `La suma de ${NUM_A.value} + ${NUM_B.value} es ${res_suma}`;

     let res_resta = parseInt(NUM_A.value) - parseInt(NUM_B.value);
     RESTA.innerHTML = `La suma de ${NUM_A.value} - ${NUM_B.value} es ${res_resta}`;

     let res_mult = parseInt(NUM_A.value) * parseInt(NUM_B.value);
     MULT.innerHTML = `La suma de ${NUM_A.value} * ${NUM_B.value} es ${res_mult}`;

     let res_div = parseInt(NUM_A.value) / parseInt(NUM_B.value);
     DIVI.innerHTML = `La suma de ${NUM_A.value} / ${NUM_B.value} es ${res_div}`;


}

            
    
    
    