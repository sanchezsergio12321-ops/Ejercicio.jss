//Una tienda de tecnología tiene su inventario en un arreglo de objetos con nombre, precio y stock 
// (mínimo 6 productos, definidos en el código). Usa filter para obtener solo los productos que tienen
//  stock mayor a 0. Luego usa map sobre ese resultado para crear un nuevo arreglo donde cada elemento 
// sea un string con el formato "Nombre — $Precio" usando toLocaleString("es-CO"). Imprime el arreglo
//  resultante con forEach. Al final usa reduce para calcular el valor total del inventario disponible
//  (precio × stock de cada producto con stock > 0) y muéstralo en consola. 

const productos = [
  { nombre: "Portátil", precio: 3500000, stock: 3 },
  { nombre: "Mouse", precio: 80000, stock: 0 },
  { nombre: "Teclado", precio: 150000, stock: 5 },
  { nombre: "Monitor", precio: 900000, stock: 2 },
  { nombre: "Impresora", precio: 700000, stock: 0 },
  { nombre: "USB", precio: 50000, stock: 10 }
];

const disponibles = productos.filter(producto => producto.stock > 0);

const lista = disponibles.map(producto =>
  `${producto.nombre} - $${producto.precio.toLocaleString("es-CO")}`
);

lista.forEach(item => console.log(item));

const total = disponibles.reduce(
  (acumulador, producto) => acumulador + producto.precio * producto.stock,
  0
);

console.log(
  `\nValor inventario: $${total.toLocaleString("es-CO")}`
);