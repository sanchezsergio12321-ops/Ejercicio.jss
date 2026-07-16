//Ejercicio 8 — [Terminal] Un gimnasio tiene registrados sus clientes en un arreglo de objetos con nombre,
//  edad, plan (1, 2 o 3) y activo (booleano). Usa filter para obtener solo los clientes activos.
//  Sobre ese resultado usa map para calcular el precio de cada cliente según su plan 
// (1 = $80.000, 2 = $130.000, 3 = $200.000) aplicando el descuento correspondiente con if/else if:
//  menores de 18 años 20% de descuento, entre 60 y 99 años 30% de descuento, los demás sin descuento. 
// El map debe retornar un objeto con nombre, plan y valorFinal. Usa forEach para imprimir cada resultado
//  y reduce para calcular el ingreso total del mes. Muestra todos los valores con toLocaleString("es-CO"). 

const clientes = [
  { nombre: "Juan", edad: 17, plan: 1, activo: true },
  { nombre: "María", edad: 25, plan: 2, activo: true },
  { nombre: "Pedro", edad: 63, plan: 3, activo: true },
  { nombre: "Ana", edad: 35, plan: 2, activo: false },
  { nombre: "Carlos", edad: 70, plan: 1, activo: true },
  { nombre: "Luisa", edad: 16, plan: 3, activo: true }
];

const activos = clientes.filter(
  cliente => cliente.activo
);

const resultado = activos.map(cliente => {

  let precio;

  if (cliente.plan === 1) {
    precio = 80000;
  } else if (cliente.plan === 2) {
    precio = 130000;
  } else {
    precio = 200000;
  }

  if (cliente.edad < 18) {
    precio *= 0.8;
  } else if (cliente.edad >= 60 && cliente.edad <= 99) {
    precio *= 0.7;
  }

  return {
    nombre: cliente.nombre,
    plan: cliente.plan,
    valorFinal: precio
  };
});

resultado.forEach(cliente => {

  console.log(
    `${cliente.nombre} | Plan ${cliente.plan} | $${cliente.valorFinal.toLocaleString("es-CO")}`
  );

});

const ingreso = resultado.reduce(
  (acumulador, cliente) => acumulador + cliente.valorFinal,
  0
);

console.log(
  `\nIngreso total: $${ingreso.toLocaleString("es-CO")}`
);