//Ejercicio 6 — [Terminal]
//  Una librería mantiene su carrito de compras como un arreglo de objetos con titulo, autor y precio.
//  Inicia el arreglo con 3 libros definidos en el código. Luego usa push para agregar 2 libros más 
// al final. Usa pop para eliminar el último libro agregado e imprime cuál fue eliminado. Usa map para 
// crear un arreglo solo con los títulos de los libros restantes e imprímelo. Finalmente usa reduce para 
// calcular el total a pagar y muéstralo con toLocaleString("es-CO"). Muestra el estado del carrito 
// después de cada operación. 


const carrito = [
  { titulo: "JavaScript", autor: "Juan Pérez", precio: 70000 },
  { titulo: "Node.js", autor: "Ana Gómez", precio: 90000 },
  { titulo: "HTML y CSS", autor: "Carlos Ruiz", precio: 60000 }
];

console.log("Carrito inicial");
console.log(carrito);

carrito.push(
  { titulo: "React", autor: "Laura Díaz", precio: 85000 },
  { titulo: "Python", autor: "Luis Torres", precio: 95000 }
);

console.log("\nDespués de push");
console.log(carrito);

const eliminado = carrito.pop();

console.log("\nLibro eliminado");
console.log(eliminado);

console.log("\nCarrito actual");
console.log(carrito);

const titulos = carrito.map(libro => libro.titulo);

console.log("\nTítulos");
console.log(titulos);

const total = carrito.reduce(
  (acumulador, libro) => acumulador + libro.precio,
  0
);

console.log(
  `\nTotal: $${total.toLocaleString("es-CO")}`
);








