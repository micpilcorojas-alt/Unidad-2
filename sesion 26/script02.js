//SWITCH/CASE

let numDay= 1
let nonDay

/*Averiguar el dia de la semana, sabiendo que
 1 -> lunes
 2 -> martes
 3 -> miercoles
 4 -> jueves
 5 -> viernes
 otro -> fin de semana

 */
switch (numDay) {
    case 1:
        nonDay= "lunes"
        break;
    case 2:
        nonDay= "martes"
        break;
    case 3:
        nonDay= "miercoles"
        break;
    case 4:
        nonDay= "jueves"
        break;
    case 5:
        nonDay= "viernes"
        break;
    default:
        nonDay= "fin de semana"
}

console.log(nonDay)

/*En una maquina expendedora de bedidas se tienen opciones:
A -> Cafe
B -> Te
C -> Cocoa
D -> Leche
*/
let opcion = "A"
let bebida 
switch (opcion) {
    case "A" :
        bebida = "Cafe"
        break;
    case "B" :
        bebida = "Te"
        break;
    case "C" :
        bebida = "Cocoa"
        break;
    case "D" :
        bebida = "Leche"
        break;
    default:
        bebida = "Opcion no valida"
}

console.log(bebida)


/* Determinar si es :
caso 1 : niño es menor a 12 años
caso 2 : adolecente entre 12 y 18 años
caso 3 : adulto entre 18 a 60 años
caso 4 : adulto mayor mayor de 60 años
*/
let edad = 25
let categoria
switch (true) {
    case (edad < 12):
        categoria = "niño"
        break;
    case (edad >= 12 && edad < 18):
        categoria = "adolecente"
        break;
    case (edad >= 18 && edad < 60):
        categoria = "adulto"
        break;
    case (edad >= 60):
        categoria = "adulto mayor"
        break;
}

console.log(categoria)