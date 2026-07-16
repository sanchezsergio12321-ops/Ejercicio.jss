//Ejercicio 7 — [Terminal]
//  Una empresa de ventas quiere analizar su desempeño semanal. Crea un arreglo de objetos con las ventas
//  de 7 días, cada objeto con dia (string) y totalVendido (número). Implementa tres funciones separadas: 
// calcularTotal(ventas) que use reduce y retorne la suma total de la semana; encontrarMejorDia(ventas) 
// que use reduce y retorne el objeto del día con mayor venta; filtrarDiasDestacados(ventas, minimo) 
// que use filter y retorne los días donde totalVendido supera el mínimo recibido como parámetro. 
// Llama las tres funciones al final e imprime sus resultados. Usa toLocaleString("es-CO") para los
//  valores. 

const ventas = [
  { dia: "Lunes", totalVendido: 250000 },
  { dia: "Martes", totalVendido: 180000 },
  { dia: "Miércoles", totalVendido: 320000 },
  { dia: "Jueves", totalVendido: 290000 },
  { dia: "Viernes", totalVendido: 500000 },
  { dia: "Sábado", totalVendido: 610000 },
  { dia: "Domingo", totalVendido: 200000 }
];

function calcularTotal(ventas) {
  return ventas.reduce(
    (acumulador, venta) => acumulador + venta.totalVendido,
    0
  );
}

function encontrarMejorDia(ventas) {
  return ventas.reduce(
    (mayor, venta) =>
      venta.totalVendido > mayor.totalVendido ? venta : mayor
  );
}

function filtrarDiasDestacados(ventas, minimo) {
  return ventas.filter(
    venta => venta.totalVendido > minimo
  );
}

console.log(
  "Total:",
  calcularTotal(ventas).toLocaleString("es-CO")
);

console.log(
  "Mejor día:",
  encontrarMejorDia(ventas)
);

console.log(
  "Días destacados:",
  filtrarDiasDestacados(ventas, 300000)
);