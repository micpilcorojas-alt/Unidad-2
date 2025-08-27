//Variables

let edadJuan= 15
let edadMaria= 25

//Determinar si que el usuario es mayor de edad mostrar en consola

if (edadJuan >= 18) {
    console.log("Usuario es mayor de edad")
}
else{
    console.log("Usuario no es mayor de edad")
}

let clima = "nublado"


//si el clima es nublado usar chompa sino no usar chompa
if (clima == "nublado") {
    console.log("Usuario debe usar chompa")
}
else{
    console.log("Usuario no debe usar chompa")
}

//*Si el usuario es maor a 18 años es mayor de edad, si el usuario es mayor a 13 años es adolecente, si el usuario es menor a 13 años es niñoñ. */
let edad=14 
if(edad>=18){
    console.log("es mayor de edad")
} else if(edad>=13){
    console.log("es adolescente")
} else{
    console.log("es niño")
} 

// si la nota es mayor o igual a 18 colocar excelente
// si la nota es mayor o igual a 16 colocar muy bien
// si la nota es mayor o igual a 14 colocar bien
// si la nota es mayor o igual a 11 colocar regular
// si la nota es mayor o igual a 7 debes estudiar
// si la nota es mayor a 2 debes pedir ayuda

let nota=5
if(nota>=18){
    console.log("Excelente")
} else if(nota>=16){
    console.log("Muy bien")
} else if(nota>=14){
    console.log("Bien")
} else if(nota>=11){
    console.log("Regular")
} else if(nota>=7){
    console.log("Debes estudiar")
} else if(nota>2){
    console.log("Debes pedir ayuda")
}


//OPERADORES LOGICOS "Y" (&&) "O" (||) 
IsRestaurantOpen= true
IsMoney= true

//ejemplo usando la &&
//Podemos comprar pizza

if(IsRestaurantOpen && IsMoney){
    console.log("Si puede comprar pizza")
}else{
    console.log("No se puede comprar pizza")
}


IsSabado= false
IsDomingo= false

//Si es sabado o domingo puedo salir a jugar, caso contrario debo ir a estudiar
if(IsSabado || IsDomingo){
    console.log("Puedo salir a jugar")
}else{
    console.log("Debo ir a estudiar")
}
