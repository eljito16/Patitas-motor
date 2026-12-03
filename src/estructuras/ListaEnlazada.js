const Nodo = require("./Nodo");

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
  }

  estaVacia() {
    return this.cabeza === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) {
          this.cola = nuevo;
        }
        this.tamanio++;
        return true;
      }
      actual = actual.siguiente;
    }
    return false;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
        } else {
          anterior.siguiente = actual.siguiente;
        }
        if (actual === this.cola) {
          this.cola = anterior;
        }
        this.tamanio--;
        return actual.dato;
      }
      anterior = actual;
      actual = actual.siguiente;
    }
    return null;
  }

  // ---------- Día 3 reto 11: versiones recursivas ----------

  // Caso base: nodo null. Reducción: el resto de la lista.
  tamanioRecursivo() {
    return this.contarDesde(this.cabeza);
  }

  contarDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return 1 + this.contarDesde(nodo.siguiente);
  }

  costoTotalRecursivo() {
    return this.sumarDesde(this.cabeza);
  }

  sumarDesde(nodo) {
    if (nodo === null) {
      return 0;
    }
    return nodo.dato.costo + this.sumarDesde(nodo.siguiente);
  }

  buscarRecursivo(condicion) {
    return this.buscarDesde(this.cabeza, condicion);
  }

  buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null;
    }
    if (condicion(nodo.dato)) {
      return nodo.dato;
    }
    return this.buscarDesde(nodo.siguiente, condicion);
  }

  // Recursa primero hasta el final y imprime al volver: sale del último al primero.
  imprimirAlReves() {
    this.imprimirAlRevesDesde(this.cabeza);
  }

  imprimirAlRevesDesde(nodo) {
    if (nodo === null) {
      return;
    }
    this.imprimirAlRevesDesde(nodo.siguiente);
    const a = nodo.dato;
    console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | $ ${a.costo.toLocaleString("es-CO")}`);
  }
}

module.exports = ListaEnlazada;