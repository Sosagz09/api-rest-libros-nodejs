//Josué Daniel Sosa Godinez-ISNP066724//

// Importamos Express para crear el servidor
const express = require('express');

// Creamos la aplicación Express
const app = express();

// Permitimos recibir datos en formato JSON
app.use(express.json());

// Puerto donde correrá el servidor (Render o local)
const PORT = process.env.PORT || 3000;

// Arreglo de libros almacenados en memoria
const libros = [
  { id: 1, nombre: "El Principito", anio: 1943 },
  { id: 2, nombre: "Cien años de soledad", anio: 1967 },
  { id: 3, nombre: "Don Quijote de la Mancha", anio: 1605 },
  { id: 4, nombre: "Harry Potter", anio: 1997 }
];

// RUTA 1: Listar todos los libros
// Se invoca cuando el cliente hace GET a /libros
app.get('/libros', (req, res) => {
  res.json(libros);
});

// RUTA 2: Buscar libros por nombre
// Se invoca cuando el cliente hace GET a /libros/buscar?nombre=xxx
app.get('/libros/buscar', (req, res) => {
  const nombre = req.query.nombre;
  const resultado = libros.filter(libro =>
    libro.nombre.toLowerCase().includes(nombre.toLowerCase())
  );
  if (resultado.length === 0) {
    return res.status(404).json({ mensaje: "No se encontró ningún libro con ese nombre" });
  }
  res.json(resultado);
});

// RUTA 3: Obtener un libro por ID
// Se invoca cuando el cliente hace GET a /libros/1 (o cualquier número)
app.get('/libros/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(libro => libro.id === id);
  if (!libro) {
    return res.status(404).json({ mensaje: "Libro no encontrado" });
  }
  res.json(libro);
});

// Iniciamos el servidor en el puerto de Render o 3000 en local
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});