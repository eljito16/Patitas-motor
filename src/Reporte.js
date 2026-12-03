const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
registro.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });
registro.registrarAtencion("Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 });
registro.registrarAtencion("Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 });
registro.registrarAtencion("Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
registro.registrarAtencion("Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 });
registro.registrarAtencion("Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 });

console.log("REPORTE DE HISTORIALES - PATITAS");
console.log("--------");

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);
  let total = 0;

  console.log(`HISTORIAL DE ${mascota.toUpperCase()}`);
  historial.recorrer((atencion) => {
    console.log(`${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $ ${atencion.costo.toLocaleString("es-CO")}`);
    total += atencion.costo;
  });

  console.log(`Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`Costo total: $ ${total.toLocaleString("es-CO")}`);

  const vacuna = historial.buscar((atencion) => atencion.motivo.toLowerCase().includes("vacunación"));
  if (vacuna === null) {
    console.log("Última vacunación: sin registro");
  } else {
    console.log(`Última vacunación: ${vacuna.fecha}`);
  }
  console.log("--------");
}