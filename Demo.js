const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const {
  catalogo,
  listarCatalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete
} = require("./src/dominio/catalogo");

function formatoHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h + ":" + String(m).padStart(2, "0");
}

const llegadas = [
  { hora: 480, mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: 485, mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: 490, mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: 500, mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: 505, mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: 520, mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: 540, mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

console.log("DEMOSTRACIÓN - PATITAS v1.0");
console.log("--------");

// ---------- 1. Catálogo ----------
console.log("1. CATÁLOGO DE SERVICIOS");
listarCatalogo(catalogo);
console.log("Servicios:", contarServicios(catalogo));
console.log("Niveles:", profundidad(catalogo));
console.log("--------");

// ---------- 2. Simulación de la mañana ----------
console.log("2. SIMULACIÓN DE LA MAÑANA");
const recepcion = new Recepcion();
const atenciones = [];
const DURACION = 20;
let reloj = llegadas[0].hora;
let i = 0;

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
  console.log(`${turno.mascota} (${turno.tipo}) | Llegada ${formatoHora(turno.hora)} | Atención ${formatoHora(reloj)} | Espera ${reloj - turno.hora} min`);
  atenciones.push({
    mascota: turno.mascota,
    atencion: { fecha: formatoHora(reloj), motivo: turno.motivo, veterinario: "Dra. Ríos", costo: 0 }
  });
  reloj += DURACION;
}
console.log("Sala vacía, llamar al siguiente:", recepcion.llamarSiguiente());
console.log("--------");

// ---------- 3. Corrección con deshacer y rehacer ----------
console.log("3. CORRECCIÓN CON DESHACER Y REHACER");
const editor = new Editor();
const luna = atenciones[1];
const motivos = (mascota) => editor.historial(mascota).map((a) => a.motivo);

editor.agregar("Max", luna.atencion);
console.log("Error: atención de Luna en Max ->", motivos("Max"));
editor.deshacer();
console.log("Deshacer ->", motivos("Max"));
editor.rehacer();
console.log("Rehacer ->", motivos("Max"));
editor.deshacer();
console.log("Deshacer otra vez ->", motivos("Max"));
console.log("--------");

// ---------- 4. Historiales finales ----------
console.log("4. HISTORIALES FINALES");
for (const item of atenciones) {
  editor.agregar(item.mascota, item.atencion);
}
for (const item of atenciones) {
  console.log(`${item.mascota}: ${motivos(item.mascota).join(", ")}`);
}
console.log("--------");

// ---------- 5. Búsqueda, ruta y paquete ----------
console.log("5. BÚSQUEDA DE UN SERVICIO");
const gata = buscarServicio(catalogo, "Gata");
console.log("Servicio:", gata.nombre, "- $", gata.precio.toLocaleString("es-CO"));
console.log("Ruta:", rutaDeServicio(catalogo, "Gata").join(" > "));
const cirugias = catalogo.subcategorias[1];
console.log("Paquete Cirugías (10 % de descuento): $", precioPaquete(cirugias).toLocaleString("es-CO"));
console.log("--------");