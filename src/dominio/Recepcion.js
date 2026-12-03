const Cola = require("./Cola");

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === "Urgencia") {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  // Con la sala vacía devuelve null, sin error.
  llamarSiguiente() {
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar();
  }

  hayEsperando() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }
}

module.exports = Recepcion;