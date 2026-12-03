const ListaEnlazada = require("../src/ListaEnlazada");

function verificar(nombre, lista, esperado) {
  const datos = lista.aArreglo();
  const ordenOk = datos.join(",") === esperado.join(",");
  const tamanioOk = lista.tamanio === esperado.length;
  const cabezaOk = esperado.length === 0
    ? lista.cabeza === null
    : lista.cabeza.dato === esperado[0];
  const colaOk = esperado.length === 0
    ? lista.cola === null
    : lista.cola.dato === esperado[esperado.length - 1];
  const ok = ordenOk && tamanioOk && cabezaOk && colaOk;
  console.log(`${nombre}: ${ok ? "OK" : "FALLO"} -> [${datos.join(", ")}] tamaño ${lista.tamanio}`);
}

const l1 = new ListaEnlazada();
l1.agregarAlFinal("A");
verificar("Caso 1: final en lista vacía", l1, ["A"]);
console.log("Cabeza y cola son el mismo nodo:", l1.cabeza === l1.cola);
console.log("--------");

const l2 = new ListaEnlazada();
l2.agregarAlInicio("A");
verificar("Caso 2: inicio en lista vacía", l2, ["A"]);
console.log("--------");

const l3 = new ListaEnlazada();
l3.agregarAlFinal("A");
l3.agregarAlFinal("B");
verificar("Caso 3: final con un nodo", l3, ["A", "B"]);
console.log("--------");

const l4 = new ListaEnlazada();
l4.agregarAlFinal("A");
l4.agregarAlInicio("B");
verificar("Caso 4: inicio con un nodo", l4, ["B", "A"]);
console.log("--------");

const l5 = new ListaEnlazada();
l5.agregarAlFinal("A");
l5.agregarAlFinal("B");
l5.agregarAlFinal("C");
l5.agregarAlFinal("D");
verificar("Caso 5: final con varios nodos", l5, ["A", "B", "C", "D"]);
console.log("--------");

const l6 = new ListaEnlazada();
l6.agregarAlFinal("A");
l6.agregarAlFinal("B");
l6.agregarAlFinal("C");
l6.agregarAlInicio("Z");
verificar("Caso 6: inicio con varios nodos", l6, ["Z", "A", "B", "C"]);
console.log("--------");

console.log("Vacía:", new ListaEnlazada().estaVacia(), "| Tamaño:", l6.obtenerTamanio());

// ---------- Día 1 reto 3: casos borde ----------
console.log("CASOS BORDE");
console.log("--------");

const e1 = new ListaEnlazada();
const r1 = e1.eliminar((d) => d === "A");
console.log("Eliminar en lista vacía devuelve null:", r1 === null);
verificar("Prueba 1", e1, []);
console.log("--------");

const e2 = new ListaEnlazada();
e2.agregarAlFinal("A");
const r2 = e2.eliminar((d) => d === "A");
console.log("Elimina el único nodo, devuelve:", r2);
verificar("Prueba 2", e2, []);
console.log("--------");

const e3 = new ListaEnlazada();
e3.agregarAlFinal("A");
e3.agregarAlFinal("B");
e3.agregarAlFinal("C");
const r3 = e3.eliminar((d) => d === "A");
console.log("Elimina la cabeza, devuelve:", r3);
verificar("Prueba 3", e3, ["B", "C"]);
console.log("--------");

const e4 = new ListaEnlazada();
e4.agregarAlFinal("A");
e4.agregarAlFinal("B");
e4.agregarAlFinal("C");
const r4 = e4.eliminar((d) => d === "C");
console.log("Elimina la cola, devuelve:", r4);
console.log("Nueva cola tiene siguiente null:", e4.cola.siguiente === null);
verificar("Prueba 4", e4, ["A", "B"]);
console.log("--------");

const e5 = new ListaEnlazada();
e5.agregarAlFinal("A");
e5.agregarAlFinal("B");
const r5 = e5.eliminar((d) => d === "X");
console.log("Eliminar inexistente devuelve null:", r5 === null);
verificar("Prueba 5", e5, ["A", "B"]);
console.log("--------");

const e6 = new ListaEnlazada();
e6.agregarAlFinal("A");
e6.agregarAlFinal("B");
e6.insertarDespuesDe((d) => d === "B", "C");
console.log("La cola ahora es C:", e6.cola.dato === "C");
verificar("Prueba 6", e6, ["A", "B", "C"]);
console.log("--------");

const e7 = new ListaEnlazada();
e7.agregarAlFinal("A");
e7.agregarAlFinal("C");
e7.insertarDespuesDe((d) => d === "A", "B");
verificar("Extra: insertar en el medio", e7, ["A", "B", "C"]);
console.log("Buscar B:", e7.buscar((d) => d === "B"));
console.log("Buscar X:", e7.buscar((d) => d === "X"));
console.log("--------");