# 📚 API REST - Libros

A simple REST API built with **Node.js** and **Express** to manage a book collection stored in memory.

Built as a learning project for the Web Programming course at **Universidad Gerardo Barrios** 🇸🇻.

---

## 🚀 Live Demo

Base URL: `https://api-rest-libros-nodejs.onrender.com`

---

## 📌 Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/libros` | Get all books |
| GET | `/libros/buscar?nombre=Harry` | Search book by name |
| GET | `/libros/:id` | Get book by ID |

---

## 📦 Tech Stack

![Node.js](https://img.shields.io/badge/-Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/-Express-000000?style=flat&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## ⚙️ Run locally

```bash
git clone https://github.com/Sosagz09/api-rest-libros-nodejs.git
cd api-rest-libros-nodejs
npm install
node app.js
```

Server will run at `http://localhost:3000`

---

## 📋 Example Response

```json
[
  { "id": 1, "nombre": "El Principito", "anio": 1943 },
  { "id": 2, "nombre": "Cien años de soledad", "anio": 1967 }
]
```
