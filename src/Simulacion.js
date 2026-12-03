const Recepcion = require("./Recepcion");
const Editor = require("./Editor");

const DURACION = 20;

const llegadas = [
  { hora: 480, mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: 485, mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: 490, mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: 500, mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: 505, mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: 520, mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: 540, mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

function formatoHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ":" + String(m).padStart(2, "0");
}

const recepcion = new Recepcion();
const editor = new Editor();
const atendidas = [];
const reporte = [];

let reloj = llegadas[0].hora;
let i = 0;
let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;
let errorSimulado = false;

console.log("SIMULACIÓN DE LA MAÑANA - PATITAS v0.2");
console.log("--------");

console.log("VALIDACIÓN: llamar al siguiente con la sala vacía");
const vacio = recepcion.llamarSiguiente();
if (vacio === null) {
  console.log("La sala está vacía, no hay a quién llamar.");
}
console.log("--------");

while (i < llegadas.length || recepcion.hayEsperando()) {
  while (i < llegadas.length && llegadas[i].hora <= reloj) {
    recepcion.registrarLlegada(llegadas[i]);
    i++;
  }

  if (!recepcion.hayEsperando()) {
    reloj = llegadas[i].hora;
    continue;
  }

  const turno = recepcion.llamarSiguiente();
  const espera = reloj - turno.hora;

  const atencion = {
    fecha: formatoHora(reloj),
    motivo: turno.motivo,
    veterinario: "Dra. Ríos",
    costo: 0
  };

  if (turno.mascota === "Luna" && !errorSimulado) {
    errorSimulado = true;
    editor.agregar("Max", atencion);
    console.log("ERROR: la atención de Luna se registró en el historial de Max.");
    console.log("Historial de Max:", editor.historial("Max").map((a) => a.motivo));
    editor.deshacer();
    console.log("Se corrigió con deshacer. Historial de Max:", editor.historial("Max").map((a) => a.motivo));
    console.log("--------");
  }
  editor.agregar(turno.mascota, atencion);

  if (!atendidas.includes(turno.mascota)) {
    atendidas.push(turno.mascota);
  }
  reporte.push({ mascota: turno.mascota, tipo: turno.tipo, llegada: turno.hora, atencion: reloj, espera: espera });

  if (turno.tipo === "Urgencia") {
    sumaUrgencias += espera;
    cantidadUrgencias++;
  } else {
    sumaGenerales += espera;
    cantidadGenerales++;
  }

  reloj += DURACION;
}

console.log("REPORTE DE ATENCIÓN");
console.log("--------");
for (const fila of reporte) {
  console.log(`${fila.mascota} (${fila.tipo})`);
  console.log(`Llegada: ${formatoHora(fila.llegada)} | Atención: ${formatoHora(fila.atencion)} | Espera: ${fila.espera} min`);
  console.log("--------");
}

console.log("PROMEDIOS DE ESPERA");
console.log(`Urgencias: ${(sumaUrgencias / cantidadUrgencias).toFixed(2)} min`);
console.log(`Generales: ${(sumaGenerales / cantidadGenerales).toFixed(2)} min`);
console.log("--------");

console.log("HISTORIALES ACTUALIZADOS");
console.log("--------");
for (const mascota of atendidas) {
  console.log(mascota);
  for (const atencion of editor.historial(mascota)) {
    console.log(`${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario}`);
  }
  console.log("--------");
}