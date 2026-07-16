//Ejercicio 1 — [Terminal] 
// Una empresa de domicilios necesita calcular el costo de entrega de 
// varios pedidos. Crea un arreglo con los nombres y pesos (en kg) de
//  5 pedidos definidos directamente en el código. Recorre el arreglo 
// con for...of y para cada pedido determina el costo: menos de 1 kg
//  cuesta $4.000, entre 1 y 3 kg cuesta $8.000, y más de 3 kg cuesta
//  $14.000. Muestra en consola el nombre del pedido, su peso y su costo
// . Al finalizar, muestra el total acumulado de todos los costos. Usa 
// const para el arreglo y toLocaleString("es-CO") para los valores
//  monetarios. 
const pedidos = [
  { nombre: "Mercado Familiar", peso: 0.8 },
  { nombre: "Electrodoméstico", peso: 4.2 },
  { nombre: "Libros", peso: 2 },
  { nombre: "Ropa", peso: 1.2 },
  { nombre: "Juguetes", peso: 3.5 }
];

let total = 0;

for (const pedido of pedidos) {
  let costo = 0;

  if (pedido.peso < 1) {
    costo = 4000;
  } else if (pedido.peso <= 3) {
    costo = 8000;
  } else {
    costo = 14000;
  }

  total += costo;

  console.log(
    `${pedido.nombre} | ${pedido.peso} kg | ${costo.toLocaleString("es-CO")}`
  );
}

console.log(
  `\nCosto total: ${total.toLocaleString("es-CO")}`
);