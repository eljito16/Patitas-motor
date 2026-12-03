const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const { catalogo, contarServicios, rutaDeServicio, buscarServicio } = require("../src/dominio/catalogo");

function probar(nombre, condicion) {
  console.log(`${condicion ? "OK   " : "FALLA"} | ${nombre}`);
}

console.log("NODO");
const n = new Nodo("A");
probar("normal: guarda el dato y siguiente es null", n.dato === "A" && n.siguiente === null);
n.siguiente = new Nodo("B");
n.siguiente = null;
probar("borde: al perder el enlace no se llega a B", n.siguiente === null);
console.log("--------");

console.log("LISTA ENLAZADA");
const lista = new ListaEnlazada();
lista.agregarAlFinal("B");
lista.agregarAlInicio("A");
probar("normal: agregar inicio y final da A, B", lista.aArreglo().join() === "A,B" && lista.tamanio === 2);
probar("borde: eliminar algo inexistente devuelve null", lista.eliminar((d) => d === "X") === null);
lista.eliminar((d) => d === "A");
lista.eliminar((d) => d === "B");
probar("borde: al eliminar todo, cabeza y cola son null", lista.cabeza === null && lista.cola === null && lista.tamanio === 0);
console.log("--------");

console.log("COLA");
const cola = new Cola();
cola.encolar(1);
cola.encolar(2);
probar("normal: sale primero el 1 (FIFO)", cola.desencolar() === 1 && cola.verFrente() === 2);
cola.desencolar();
probar("borde: vacía, desencolar da null y frente/final son null", cola.desencolar() === null && cola.frente === null && cola.final === null);
console.log("--------");

console.log("PILA");
const pila = new Pila();
pila.apilar(1);
pila.apilar(2);
probar("normal: sale primero el 2 (LIFO)", pila.desapilar() === 2 && pila.verTope() === 1);
pila.desapilar();
probar("borde: vacía, desapilar da null", pila.desapilar() === null && pila.estaVacia());
console.log("--------");

console.log("REGISTRO CLÍNICO");
const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { motivo: "Vacuna", costo: 10 });
probar("normal: crea el historial de Lola", registro.obtenerHistorial("Lola").obtenerTamanio() === 1);
probar("borde: mascota inexistente devuelve null", registro.obtenerHistorial("Fantasma") === null);
console.log("--------");

console.log("RECEPCIÓN");
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Toby", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
probar("normal: la urgencia sale antes", recepcion.llamarSiguiente().mascota === "Luna");
recepcion.llamarSiguiente();
probar("borde: sala vacía devuelve null", recepcion.llamarSiguiente() === null);
console.log("--------");

console.log("EDITOR");
const editor = new Editor();
const a = { motivo: "A" };
editor.agregar("Lola", a);
editor.deshacer();
probar("normal: deshacer quita la atención", editor.historial("Lola").length === 0);
editor.rehacer();
probar("normal: rehacer la devuelve", editor.historial("Lola").length === 1);
probar("borde: rehacer sin nada que rehacer da false", editor.rehacer() === false);
probar("borde: deshacer con pila vacía da false", new Editor().deshacer() === false);
console.log("--------");

console.log("CATÁLOGO");
probar("normal: 9 servicios", contarServicios(catalogo) === 9);
probar("normal: ruta de Gata", rutaDeServicio(catalogo, "Gata").join() === "Patitas,Cirugías,Esterilización,Gata");
probar("borde: servicio inexistente devuelve null", buscarServicio(catalogo, "Peluquería") === null);
console.log("--------");