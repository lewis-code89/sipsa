// ======================================
// CONTROL DEL PASO ACTUAL DEL MODAL
// ======================================
let pasoActual = 1;


// ======================================
// VARIABLES DEL HORARIO SELECCIONADO
// ======================================
let diaSeleccionado="";
let horaSeleccionada="";


// ======================================
// ABRIR MODAL DE RESERVA
// ======================================
function abrirModal(especialidad){

// guarda la especialidad elegida
localStorage.setItem("especialidad",especialidad);

// muestra el modal
document.getElementById("modalCita").style.display="flex";

// muestra la especialidad en el resumen
document.getElementById("especialidadElegida").innerText=especialidad;

// carga los horarios desde Node.js
cargarHorarios();

}


// ======================================
// CARGAR HORARIOS DESDE EL SERVIDOR
// ======================================
function cargarHorarios(){

const especialidad=localStorage.getItem("especialidad");

fetch("/horarios/"+especialidad)

.then(res=>res.json())

.then(data=>{

const contenedor=document.getElementById("contenedorHorarios");

contenedor.innerHTML="";

data.forEach(h=>{

const boton=document.createElement("button");

boton.innerText=h.dia+" - "+h.hora;

boton.onclick=()=>seleccionarHorario(h.dia,h.hora);

contenedor.appendChild(boton);

});

});

}


// ======================================
// SELECCIONAR HORARIO
// ======================================
function seleccionarHorario(dia,hora){

diaSeleccionado=dia;
horaSeleccionada=hora;

// muestra el horario en el resumen
document.getElementById("diaCita").innerText=dia;
document.getElementById("horaCita").innerText=hora;

siguientePaso();

}


// ======================================
// PASAR AL SIGUIENTE PASO
// ======================================
function siguientePaso(){

pasoActual++;

if(pasoActual>3) pasoActual=3;

// cuando llega al paso 3 llena el resumen
if(pasoActual===3){

const dni=document.querySelector("input[placeholder='DNI']").value;
const nombre=document.querySelector("input[placeholder='Nombres y Apellidos']").value;
const correo=document.querySelector("input[placeholder='Correo electrónico']").value;

document.getElementById("dniResumen").innerText=dni;
document.getElementById("nombreResumen").innerText=nombre;
document.getElementById("correoResumen").innerText=correo;

}
actualizarPasos();

}


// ======================================
// ACTUALIZAR INTERFAZ DEL MODAL
// ======================================
function actualizarPasos(){

document.querySelectorAll(".paso").forEach(p=>p.classList.remove("activo"));

document.getElementById("step"+pasoActual).classList.add("activo");

document.getElementById("barraProgreso").style.width=(pasoActual*33)+"%";

}


// ======================================
// CONFIRMAR CITA
// ======================================
function confirmarCita(){

// obtener datos del formulario
const dni=document.querySelector("input[placeholder='DNI']").value;
const nombre=document.querySelector("input[placeholder='Nombres y Apellidos']").value;
const correo=document.querySelector("input[placeholder='Correo electrónico']").value;

const especialidad=localStorage.getItem("especialidad");

// enviar datos al backend
fetch("/reservar",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

especialidad,
dia:diaSeleccionado,
hora:horaSeleccionada,
dni,
nombre,
correo

})

})

.then(res=>res.json())

.then(data=>{

alert(data.mensaje);

cerrarModal();

});

}


// ======================================
// CERRAR MODAL
// ======================================
function cerrarModal(){

document.getElementById("modalCita").style.display="none";

pasoActual=1;

actualizarPasos();

}


// ======================================
// CANCELAR RESERVA
// ======================================
function cancelarReserva(){

cerrarModal();

}