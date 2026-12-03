const Nodo = require("../src/Nodo");

const nodo1 = new Nodo({ fecha: "02/02", motivo: "Vacunación", veterinario: "Dra. Ríos", costo: 85000 });
const nodo2 = new Nodo({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
const nodo3 = new Nodo({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

console.log("HISTORIAL DE LOLA");
console.log("--------");

let actual = cabeza;
while (actual !== null) {
  const a = actual.dato;
  console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | $ ${a.costo.toLocaleString("es-CO")}`);
  actual = actual.siguiente;
}
console.log("--------");

let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total: $ ${costoTotal.toLocaleString("es-CO")}`);
console.log("--------");

nodo1.siguiente = null;

console.log("ENLACE PERDIDO (nodo1.siguiente = null)");
actual = cabeza;
while (actual !== null) {
  console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
  actual = actual.siguiente;
}
console.log("--------");