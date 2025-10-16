// ==============================
//  Práctica 6 – Programación Estructurada
//  Estudiante: Jekssy Odeli Bernal Montesinos U20250299
// ==============================

// Inventario del Héroe
let inventario = [
  { nombre: "Espada", precio: 100, cantidad: 1 },
  { nombre: "Poción", precio: 30, cantidad: 3 },
  { nombre: "Escudo", precio: 80, cantidad: 1 }
];

// 1️⃣ Mostrar todos los ítems con forEach
console.log("1. Inventario actual:");
inventario.forEach(item => {
  console.log(`${item.nombre} - Precio: ${item.precio} - Cantidad: ${item.cantidad}`);
});

// 2️⃣ Agregar un nuevo objeto con push
inventario.push({ nombre: "Arco", precio: 120, cantidad: 1 });
console.log("\n2. Después de agregar el Arco:");
inventario.forEach(item => {
  console.log(`${item.nombre} - Precio: ${item.precio} - Cantidad: ${item.cantidad}`);
});

// 3️⃣ Eliminar el último objeto con pop
inventario.pop();
console.log("\n3. Después de eliminar el último ítem:");
inventario.forEach(item => {
  console.log(`${item.nombre} - Precio: ${item.precio} - Cantidad: ${item.cantidad}`);
});

// 4️⃣ Mostrar solo los ítems con precio mayor a 50 usando filter
let caros = inventario.filter(item => item.precio > 50);
console.log("\n4. Ítems con precio mayor a 50:");
caros.forEach(item => console.log(`${item.nombre} - Precio: ${item.precio}`));

// 5️⃣ Obtener un array con solo los nombres usando map
let nombres = inventario.map(item => item.nombre);
console.log("\n5. Solo los nombres de los ítems:");
console.log(nombres);

// 6️⃣ Verificar si existe algún ítem con precio mayor a 100 usando some
let hayCaro = inventario.some(item => item.precio > 100);
console.log("\n6. ¿Hay algún ítem con precio mayor a 100?");
console.log(hayCaro ? "Sí, hay ítems con precio mayor a 100." : "No, no hay ítems tan caros.");

// 7️⃣ Verificar si todos los ítems tienen cantidad mayor a 0 usando every
let todosConCantidad = inventario.every(item => item.cantidad > 0);
console.log("\n7. ¿Todos los ítems tienen cantidad mayor a 0?");
console.log(todosConCantidad ? "Sí, todos tienen cantidad mayor a 0." : "No, hay alguno con cantidad 0.");

// 8️⃣ Calcular el valor total del inventario (precio * cantidad) usando reduce
let total = inventario.reduce((acum, item) => acum + (item.precio * item.cantidad), 0);
console.log("\n8. Valor total del inventario:");
console.log(`El valor total del inventario es: ${total}`);
