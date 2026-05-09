// ======================================
// CARGA DE VARIABLES DE ENTORNO
// ======================================
require("dotenv").config();


// ======================================
// IMPORTACIÓN DE MÓDULOS
// ======================================
const express = require("express"); // framework del servidor
const path = require("path"); // manejo de rutas del sistema
const fs = require("fs");


// ======================================
// CREACIÓN DEL SERVIDOR
// ======================================
const app = express();
const PORT = process.env.PORT || 3000;


// ======================================
// MIDDLEWARES
// ======================================

// permite recibir datos en formato JSON
app.use(express.json());

// permite recibir datos desde formularios HTML
app.use(express.urlencoded({ extended: true }));

// define la carpeta donde está el frontend
app.use(express.static(path.join(__dirname, "../Codigo")));


// ======================================
// BASE DE DATOS SIMULADA (PACIENTES)
// ======================================
// esto simula una base de datos real

const pacientes = [
    {
        dni: "76359175",
        cui: "5",
        fecha: "2005-12-03",
        nombres: "Harold David",
        apellidos: "Mamani Silva",
        centro: "Delicias de Villa",
        ubicacion: "Cordillera Occidental, Chorrillos 15057"
    },

    {
        dni: "71515150",
        cui: "6",
        fecha: "2005-01-01",
        nombres: "Juan Fernando",
        apellidos: "Sotelo Chahua",
        centro: "Leoncio Prado",
        ubicacion: "Jirón, San Martín, San Juan de Miraflores 15806"
    },

    {
        dni: "71167132",
        cui: "6",
        fecha: "2005-01-02",
        nombres: "Ever Diego",
        apellidos: "Pérez Zárate",
        centro: "Gaudencio Bernasconi",
        ubicacion: "Av. Almte. Miguel Grau 198, Barranco 15063"
    }
];


// ======================================
// HORARIOS POR ESPECIALIDAD
// ======================================
// cada especialidad tiene sus propios horarios

const horarios = {

"Medicina General":[
    {dia:"Lunes 12 de Mayo",hora:"8:00 AM"},
    {dia:"Lunes 12 de Mayo",hora:"10:00 AM"},
    {dia:"Domingo 31 de Mayo", hora:"11:30 AM"}
],

"Pediatría":[
    {dia:"Viernes 8 de Mayo", hora:"6:05 PM"},
    {dia:"Martes 13 de Mayo",hora:"9:00 AM"},
    {dia:"Martes 13 de Mayo",hora:"11:00 AM"}
],

"Obstetricia":[
    {dia:"Lunes 11 de Mayo", hora:"7:50 AM"},
    {dia:"Miércoles 14 de Mayo",hora:"8:30 AM"},
    {dia:"Miércoles 14 de Mayo",hora:"10:30 AM"}
],

"Odontología":[
    {dia:"Jueves 15 de Mayo",hora:"9:00 AM"},
    {dia:"Jueves 15 de Mayo",hora:"11:00 AM"},
    {dia:"Domingo 17 de Mayo", hora:"11:05 AM"}
],

"Enfermería":[
    {dia:"Jueves 21 de Mayo", hora:"9:05 AM"},
    {dia:"Viernes 22 de Mayo", hora:"3:15 PM"},
    {dia:"Domingo 24 de Mayo", hora:"5:55 PM"}
],

"Laboratorio":[
    {dia:"Martes 26 de Mayo", hora:"6:20 PM"},
    {dia:"Miércoles 27 de Mayo", hora:"1:35 PM"},
    {dia:"Jueves 28 de Mayo", hora:"4:45 PM"}
]

};
// ======================================
// BASE DE DATOS DE CITAS (JSON)
// ======================================

const archivoCitas = path.join(__dirname,"citas.json");

let citas=[];

if(fs.existsSync(archivoCitas)){
citas=JSON.parse(fs.readFileSync(archivoCitas));
}

// ======================================
// RUTA PRINCIPAL
// ======================================
// muestra la página inicial

app.get("/",(req,res)=>{

res.sendFile(path.join(__dirname,"../Codigo/main/index.html"));

});


// ======================================
// CONSULTA DE PACIENTE
// ======================================
// valida si el paciente existe

app.post("/consultar",(req,res)=>{

const {dni,cui,fecha}=req.body;

const paciente=pacientes.find(p=>
p.dni===dni &&
p.cui===cui &&
p.fecha===fecha
);

if(!paciente){
return res.status(404).json({mensaje:"Paciente no encontrado"});
}

// guarda los datos del paciente en localStorage
res.send(`
<script>
localStorage.setItem("paciente",'${JSON.stringify(paciente)}');
window.location="/branch_one/pw_2.html";
</script>
`);

});


// ======================================
// OBTENER HORARIOS POR ESPECIALIDAD
// ======================================
// devuelve los horarios disponibles


app.get("/horarios/:especialidad",(req,res)=>{

const especialidad=req.params.especialidad;

const data=horarios[especialidad];

if(!data){
return res.status(404).json({mensaje:"Especialidad no encontrada"});
}

res.json(data);

});
// ======================================
// OBTENER HISTORIAL DE CITAS
// ======================================

app.get("/historial/:dni",(req,res)=>{

const dni=req.params.dni;

const historial=citas.filter(c=>c.dni===dni);

res.json(historial);

});
// ======================================
// CANCELAR CITA
// ======================================

app.delete("/cancelar",(req,res)=>{

const {especialidad,dia,hora,dni}=req.body;

const index=citas.findIndex(c=>
c.especialidad===especialidad &&
c.dia===dia &&
c.hora===hora &&
c.dni===dni
);

if(index===-1){
return res.status(404).json({mensaje:"Cita no encontrada"});
}

const cita=citas.splice(index,1)[0];

fs.writeFileSync(archivoCitas,JSON.stringify(citas,null,2));

horarios[cita.especialidad].push({
dia:cita.dia,
hora:cita.hora
});

res.json({mensaje:"Cita cancelada"});

});


// ======================================
// REGISTRAR CITA
// ======================================

app.post("/reservar",(req,res)=>{

// ======================================
// HISTORIAL DE CITAS
// ======================================


const {especialidad,dia,hora,dni,nombre,correo}=req.body;

// guardar cita
const nuevaCita={
especialidad,
dia,
hora,
dni,
nombre,
correo
};

citas.push(nuevaCita);
fs.writeFileSync(archivoCitas,JSON.stringify(citas,null,2));

// eliminar horario disponible
const lista=horarios[especialidad];

const index=lista.findIndex(h=>h.dia===dia && h.hora===hora);

if(index!==-1){
lista.splice(index,1);
}

console.log("CITA GUARDADA:",nuevaCita);

res.json({
mensaje:"Cita registrada con éxito"
});

});


// ======================================
// INICIO DEL SERVIDOR
// ======================================

app.listen(PORT,()=>{

console.log(`Servidor corriendo en http://localhost:${PORT}`);

});