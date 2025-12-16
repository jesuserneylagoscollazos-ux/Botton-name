function saludar () {
let nombre = document.getElementById("nombre").value;

let mensaje = "¡Hola, " + nombre + "!BIenvenido/a al ejercicio de Html, Css y JS.";

document.getElementById("mensaje").innerText = mensaje;
}