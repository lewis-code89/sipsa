
// Obtiene del navegador los datos guardados con la clave "paciente"
const datos = JSON.parse(localStorage.getItem("paciente"));

// Verifica si existen datos
if(datos){

// Coloca los nombres en el elemento con id="nombres"
document.getElementById("nombres").innerText = datos.nombres;

// Coloca los apellidos
document.getElementById("apellidos").innerText = datos.apellidos;

// Coloca el DNI
document.getElementById("dni").innerText = datos.dni;

// Coloca el centro de atención
document.getElementById("centro").innerText = datos.centro;

// Coloca la dirección
document.getElementById("direccion").innerText = datos.ubicacion;

}