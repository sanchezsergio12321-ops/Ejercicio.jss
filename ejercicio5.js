//Ejercicio 5 — [Terminal] 
// Un restaurante registra los pedidos del día en un arreglo de objetos con mesa,
//  plato y valor (mínimo 5 pedidos). Usa find para localizar el primer pedido cuyo valor supere $50.000 
// e imprímelo. Usa filter para obtener todos los pedidos con valor menor o igual a $50.000. Usa reduce
//  para calcular el total recaudado en el día. Muestra en consola: el primer pedido costoso encontrado,
//  la lista de pedidos económicos y el total del día. Todos los valores monetarios
//  con toLocaleString("es-CO"). 

const pedidos = [
  { mesa: 1, plato: "Bandeja Paisa", valor: 35000 },
  { mesa: 2, plato: "Parrillada", valor: 70000 },
  { mesa: 3, plato: "Hamburguesa", valor: 28000 },
  { mesa: 4, plato: "Salmón", valor: 60000 },
  { mesa: 5, plato: "Pizza", valor: 45000 }
];

const costoso = pedidos.find(pedido => pedido.valor > 50000);

const economicos = pedidos.filter(
  pedido => pedido.valor <= 50000
);

const total = pedidos.reduce(
  (acumulador, pedido) => acumulador + pedido.valor,
  0
);

console.log("Primer pedido costoso:");
console.log(costoso);

console.log("\nPedidos económicos:");
console.log(economicos);

console.log(
  `\nTotal: $${total.toLocaleString("es-CO")}`
);