function buscarCita(){

const dni=document.getElementById("dni").value;

if(!/^\d{8}$/.test(dni)){
alert("El DNI debe tener 8 dígitos");
return;
}

fetch("/historial/"+dni)

.then(res=>res.json())

.then(data=>{

const cont=document.getElementById("resultado");

cont.innerHTML="";

if(data.length===0){
cont.innerHTML="<p>No tienes citas registradas</p>";
return;
}

data.forEach(cita=>{

const div=document.createElement("div");

div.className="cita";

div.innerHTML=`

<p><b>Nombre:</b> ${cita.nombre}</p>
<p><b>DNI:</b> ${cita.dni}</p>
<p><b>Especialidad:</b> ${cita.especialidad}</p>
<p><b>Día:</b> ${cita.dia}</p>
<p><b>Hora:</b> ${cita.hora}</p>

<button class="cancelar" onclick='cancelarCita(${JSON.stringify(cita)})'>
Cancelar cita
</button>

`;

cont.appendChild(div);

});

});

}


function cancelarCita(cita){

fetch("/cancelar",{

method:"DELETE",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(cita)

})

.then(res=>res.json())

.then(data=>{

alert(data.mensaje);

buscarCita();

});

}