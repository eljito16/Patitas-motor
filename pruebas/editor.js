const Editor = require("../src/Editor");

const editor = new Editor();
const A = { motivo: "A" };
const B = { motivo: "B" };
const C = { motivo: "C" };

function texto(lista) {
  return "[" + lista.map((x) => x.motivo).join(", ") + "]";
}

function acciones(pila) {
  return "[" + pila.aArreglo().map((a) => a.tipo + " " + a.atencion.motivo).join(", ") + "]";
}

function mostrar(paso, nombre, esperado) {
  const actual = texto(editor.historial("Lola"));
  console.log(`Paso ${paso}: ${nombre}`);
  console.log(`Historial: ${actual} ${actual === esperado ? "OK" : "FALLO (esperado " + esperado + ")"}`);
  console.log(`Deshacer (tope primero): ${acciones(editor.pilaDeshacer)}`);
  console.log(`Rehacer (tope primero): ${acciones(editor.pilaRehacer)}`);
  console.log("--------");
}

console.log("DESHACER Y REHACER - PATITAS");
console.log("--------");

editor.agregar("Lola", A);
mostrar(1, "agregar A", "[A]");

editor.agregar("Lola", B);
mostrar(2, "agregar B", "[A, B]");

editor.eliminar("Lola", (d) => d === A);
mostrar(3, "eliminar A", "[B]");

editor.deshacer();
mostrar(4, "deshacer", "[A, B]");

editor.deshacer();
mostrar(5, "deshacer", "[A]");

editor.rehacer();
mostrar(6, "rehacer", "[A, B]");

editor.agregar("Lola", C);
mostrar(7, "agregar C", "[A, B, C]");

const hizo = editor.rehacer();
console.log("El último rehacer hizo algo:", hizo);
mostrar(8, "rehacer", "[A, B, C]");

const vacio = new Editor();
console.log("Deshacer con pila vacía:", vacio.deshacer());
console.log("Rehacer con pila vacía:", vacio.rehacer());
console.log("--------");