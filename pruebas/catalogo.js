const { catalogo, contarServicios, listarCatalogo, profundidad } = require("../src/catalogo");

console.log("CATÁLOGO ORIGINAL");
listarCatalogo(catalogo);
console.log("Servicios:", contarServicios(catalogo), "(esperado 9)");
console.log("Profundidad:", profundidad(catalogo), "(esperado 3)");
console.log("--------");

const especializada = catalogo.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Examen de ojos", precio: 95000 }],
  subcategorias: []
});

console.log("CATÁLOGO CON OFTALMOLOGÍA");
listarCatalogo(catalogo);
console.log("Servicios:", contarServicios(catalogo), "(esperado 10)");
console.log("Profundidad:", profundidad(catalogo), "(esperado 4)");
console.log("--------");

console.log("CIRUGÍAS");
console.log("Servicios:", contarServicios(catalogo.subcategorias[1]), "(esperado 3)");
console.log("--------");