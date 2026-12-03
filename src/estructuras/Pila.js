const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.cantidad++;
  }

  desapilar() {
    if (this.tope === null) {
      return null;
    }
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad--;
    return dato;
  }

  verTope() {
    if (this.tope === null) {
      return null;
    }
    return this.tope.dato;
  }

  estaVacia() {
    return this.tope === null;
  }

  tamanio() {
    return this.cantidad;
  }

  // Solo para pruebas: devuelve los datos del tope hacia la base. Es O(n).
  aArreglo() {
    const datos = [];
    let actual = this.tope;
    while (actual !== null) {
      datos.push(actual.dato);
      actual = actual.siguiente;
    }
    return datos;
  }
}

module.exports = Pila;