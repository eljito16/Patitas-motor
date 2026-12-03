const Cola = require("../src/Cola");

const cola = new Cola();

console.log("COLA DE RECEPCIÓN - PATITAS");
console.log("--------");

const turnos = [
  { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacunación" },
  { mascota: "Toby", tutor: "Luis", horaLlegada: "08:10", motivo: "Cojera" },
  { mascota: "Mía", tutor: "Sara", horaLlegada: "08:15", motivo: "Control" },
  { mascota: "Rocky", tutor: "Pedro", horaLlegada: "08:30", motivo: "Limpieza dental" },
  { mascota: "Nina", tutor: "Marta", horaLlegada: "08:40", motivo: "Consulta" }
];

for (const turno of turnos) {
  cola.encolar(turno);
}

console.log("Esperando:", cola.tamanio());
console.log("Sigue:", cola.verFrente().mascota);
console.log("Después de verFrente sigue habiendo:", cola.tamanio());
console.log("--------");

console.log("ORDEN DE ATENCIÓN");
while (!cola.estaVacia()) {
  const turno = cola.desencolar();
  console.log(`${turno.horaLlegada} | ${turno.mascota} | ${turno.tutor} | ${turno.motivo}`);
}
console.log("--------");

console.log("COLA VACÍA");
console.log("Desencolar devuelve null:", cola.desencolar() === null);
console.log("frente es null:", cola.frente === null);
console.log("final es null:", cola.final === null);
console.log("Tamaño:", cola.tamanio());
console.log("--------");

console.log("COMPARACIÓN CON ARREGLO (100.000 turnos)");

const colaNodos = new Cola();
console.time("Cola de nodos: encolar");
for (let i = 0; i < 100000; i++) {
  colaNodos.encolar({ mascota: "M" + i, tutor: "T" + i, horaLlegada: "08:00", motivo: "Consulta" });
}
console.timeEnd("Cola de nodos: encolar");
console.time("Cola de nodos: desencolar");
while (!colaNodos.estaVacia()) {
  colaNodos.desencolar();
}
console.timeEnd("Cola de nodos: desencolar");

const arreglo = [];
console.time("Arreglo: push");
for (let i = 0; i < 100000; i++) {
  arreglo.push({ mascota: "M" + i, tutor: "T" + i, horaLlegada: "08:00", motivo: "Consulta" });
}
console.timeEnd("Arreglo: push");
console.time("Arreglo: shift");
while (arreglo.length > 0) {
  arreglo.shift();
}
console.timeEnd("Arreglo: shift");
console.log("--------");