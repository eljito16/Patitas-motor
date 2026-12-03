const {
  catalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango
} = require("../src/catalogo");

console.log("BUSCAR SERVICIO");
console.log("Primer nivel (Consulta general):", buscarServicio(catalogo, "Consulta general"));
console.log("Más profundo (Dermatología):", buscarServicio(catalogo, "Dermatología"));
console.log("No existe (Peluquería):", buscarServicio(catalogo, "Peluquería"));
console.log("--------");

console.log("RUTA DE SERVICIO");
console.log("Gata:", rutaDeServicio(catalogo, "Gata"));
console.log("Dermatología:", rutaDeServicio(catalogo, "Dermatología"));
console.log("Rabia:", rutaDeServicio(catalogo, "Rabia"));
console.log("Peluquería:", rutaDeServicio(catalogo, "Peluquería"));
console.log("--------");

console.log("PRECIO PAQUETE");
const cirugias = catalogo.subcategorias[1];
console.log("Cirugías:", precioPaquete(cirugias), "(esperado 702000)");
console.log("Categoría vacía:", precioPaquete({ nombre: "Vacía", servicios: [], subcategorias: [] }), "(esperado 0)");
console.log("--------");

console.log("SERVICIOS EN RANGO 80.000 a 150.000");
const enRango = serviciosEnRango(catalogo, 80000, 150000);
for (const s of enRango) {
  console.log(`${s.nombre}: ${s.precio}`);
}
console.log("Cantidad:", enRango.length, "(esperado 5)");
console.log("Rango sin resultados:", serviciosEnRango(catalogo, 1, 10).length, "(esperado 0)");
console.log("--------");