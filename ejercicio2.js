//Ejercicio 2 — [Terminal] 
//Un colegio necesita clasificar a sus estudiantes según su promedio. Crea un arreglo de objetos con 6 
//estudiantes, cada uno con nombre y promedio (definidos en el código). Recorre el arreglo con for...of
//y muestra para cada estudiante su nombre, promedio y categoría: "EXCELENTE" si el promedio es mayor o
//igual a 4.5, "BUENO" si está entre 3.5 y 4.4, "BÁSICO" si está entre 3.0 y 3.4, y "BAJO" si es menor 
//a 3.0. Al finalizar cuenta cuántos estudiantes hay en cada categoría y muéstralo en consola. Usa const
//para el arreglo. 

const estudiantes = [
  { nombre: "Laura", promedio: 4.8 },
  { nombre: "Juan", promedio: 4.1 },
  { nombre: "Camila", promedio: 3.3 },
  { nombre: "Pedro", promedio: 2.7 },
  { nombre: "María", promedio: 4.6 },
  { nombre: "Carlos", promedio: 3.8 }
];

let excelente = 0;
let bueno = 0;
let basico = 0;
let bajo = 0;

for (const estudiante of estudiantes) {

  let categoria;

  if (estudiante.promedio >= 4.5) {
    categoria = "EXCELENTE";
    excelente++;
  } else if (estudiante.promedio >= 3.5) {
    categoria = "BUENO";
    bueno++;
  } else if (estudiante.promedio >= 3.0) {
    categoria = "BÁSICO";
    basico++;
  } else {
    categoria = "BAJO";
    bajo++;
  }

  console.log(
    `${estudiante.nombre} - ${estudiante.promedio} - ${categoria}`
  );
}

console.log("\nResumen");
console.log("Excelente:", excelente);
console.log("Bueno:", bueno);
console.log("Básico:", basico);
console.log("Bajo:", bajo);