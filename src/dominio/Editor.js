const RegistroClinico = require("./RegistroClinico");
const Pila = require("./Pila");

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion, anterior: null });
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    let encontrado = null;
    let anterior = null;
    let previo = null;
    historial.recorrer((dato) => {
      if (encontrado === null && condicion(dato)) {
        encontrado = dato;
        anterior = previo;
      }
      previo = dato;
    });

    if (encontrado === null) {
      return null;
    }

    historial.eliminar((dato) => dato === encontrado);
    this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, atencion: encontrado, anterior });
    this.pilaRehacer = new Pila();
    return encontrado;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaDeshacer.desapilar();
    if (accion.tipo === "agregar") {
      this.quitar(accion);
    } else {
      this.poner(accion);
    }
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }
    const accion = this.pilaRehacer.desapilar();
    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      this.quitar(accion);
    }
    this.pilaDeshacer.apilar(accion);
    return true;
  }

  // Quita la atención de la acción del historial.
  quitar(accion) {
    this.registro.obtenerHistorial(accion.mascota).eliminar((dato) => dato === accion.atencion);
  }

  // Devuelve la atención a su lugar: después de "anterior", o al inicio si no había.
  poner(accion) {
    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.anterior === null) {
      historial.agregarAlInicio(accion.atencion);
    } else {
      historial.insertarDespuesDe((dato) => dato === accion.anterior, accion.atencion);
    }
  }

  historial(mascota) {
    const lista = this.registro.obtenerHistorial(mascota);
    if (lista === null) {
      return [];
    }
    return lista.aArreglo();
  }
}

module.exports = Editor;