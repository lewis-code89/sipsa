let pasoActual = 1;

function abrirModal(especialidad){
    document.getElementById("modalCita").style.display="flex";
    document.getElementById("especialidadElegida").innerText = especialidad;
}

function cerrarModal(){
    document.getElementById("modalCita").style.display="none";
    pasoActual = 1;
    actualizarPasos();
}

function siguientePaso(){
    pasoActual++;
    if(pasoActual>3) pasoActual=3;
    actualizarPasos();
}

function actualizarPasos(){
    document.querySelectorAll(".paso").forEach(p=>p.classList.remove("activo"));
    document.getElementById("step"+pasoActual).classList.add("activo");
    document.getElementById("barraProgreso").style.width = (pasoActual*33)+"%";
}

function confirmarCita(){
    alert("Cita reservada correctamente");
    cerrarModal();
}
let diaSeleccionado="";
let horaSeleccionada="";

function seleccionarHorario(dia,hora){
    diaSeleccionado = dia;
    horaSeleccionada = hora;
    document.getElementById("diaCita").innerText = diaSeleccionado;
    document.getElementById("horaCita").innerText = horaSeleccionada;
    siguientePaso();
}
function cancelarReserva(){
    document.getElementById("modalCita").style.display = "none";
    pasoActual = 1;
    actualizarPasos();
}