const RegistroClinico = require("../src/RegistroClinico");
const ListaEnlazada = require("../src/ListaEnlazada");

const registro = new RegistroClinico();
registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });
registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

console.log("COMPARACIÓN ITERATIVA VS RECURSIVA");
console.log("--------");

for (const mascota of registro.obtenerMascotas()) {
  const h = registro.obtenerHistorial(mascota);

  let costoIterativo = 0;
  h.recorrer((a) => {
    costoTotal(a);
  });
  function costoTotal(a) {
    costoIterativo += a.costo;
  }

  const esVacuna = (a) => a.motivo.includes("Vacunación");
  const bi = h.buscar(esVacuna);
  const br = h.buscarRecursivo(esVacuna);

  console.log(mascota);
  console.log("Tamaño:", h.obtenerTamanio(), h.tamanioRecursivo(), h.obtenerTamanio() === h.tamanioRecursivo() ? "OK" : "DIFERENTE");
  console.log("Costo:", costoIterativo, h.costoTotalRecursivo(), costoIterativo === h.costoTotalRecursivo() ? "OK" : "DIFERENTE");
  console.log("Buscar vacuna:", bi === br ? "OK" : "DIFERENTE");
  console.log("--------");
}

console.log("IMPRIMIR AL REVÉS (Lola)");
registro.obtenerHistorial("Lola").imprimirAlReves();
console.log("--------");

console.log("PRUEBA CON 100.000 ATENCIONES");
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ fecha: "01/01", motivo: "Consulta", veterinario: "Dra. Ríos", costo: 1000 });
}
console.log("Tamaño iterativo:", grande.obtenerTamanio());
try {
  console.log("Tamaño recursivo:", grande.tamanioRecursivo());
} catch (error) {
  console.log("Error:", error.name, "-", error.message);
}
console.log("--------");