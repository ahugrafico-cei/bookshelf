# BookShelf

## 1. Descripción del proyecto

BookShelf es una aplicación web de biblioteca personal que permite registrar, consultar, modificar y eliminar libros. También permite buscar libros por título o autor y filtrarlos según su estado de lectura.

La aplicación no ofrece servicios de venta ni lectura digital. Su objetivo es organizar una colección personal de libros.

## 2. Tecnologías utilizadas

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express
- Mongoose

### Base de datos
- MongoDB Atlas

### Herramientas
- Visual Studio Code
- Git y GitHub
- Postman
- Google Stitch
- ChatGPT

## 3. Funcionalidades

- Registrar libros.
- Consultar todos los libros.
- Editar la información de un libro.
- Eliminar libros.
- Buscar por título o autor.
- Filtrar por estado de lectura.
- Consultar estadísticas de la biblioteca.

## 4. Estructura del proyecto

```text
bookshelf/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   ├── books.http
│   ├── books.postman.json
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── PLAN.md
├── AGENTS.md
├── SKILLS.md
├── TASKS.md
└── README.md
```

## 5. Instalación

### Requisitos
- Node.js y npm.
- Una cuenta de MongoDB Atlas.
- Visual Studio Code.

### Backend

Abrir una terminal dentro de la carpeta `backend` y ejecutar:

```bash
npm install
```

Configurar el archivo `.env` con las variables necesarias:

```env
MONGODB_URI=TU_URI_DE_MONGODB
PORT=3000
```

Iniciar el servidor:

```bash
npm run dev
```

### Frontend

Abrir otra terminal dentro de la carpeta `frontend` y ejecutar:

```bash
npm install
npm run dev
```

Abrir en el navegador:

http://localhost:5173

## 6. API REST

La API utiliza la siguiente dirección base:

`http://localhost:3000/api/books`

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/books | Obtener libros |
| POST | /api/books | Registrar libro |
| PUT | /api/books/:id | Actualizar libro |
| DELETE | /api/books/:id | Eliminar libro |

## 7. Modelo de datos

Cada libro contiene:

- title: título.
- author: autor.
- genre: género.
- year: año de publicación.
- status: estado de lectura.
- cover: URL opcional de portada.

Los estados disponibles son:
- Pendiente
- Leyendo
- Leído

## 8. Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo.

Sus principales aplicaciones fueron:

- Planificación y organización del proyecto.
- Orientación sobre la estructura del frontend y backend.
- Apoyo en la implementación de operaciones CRUD.
- Revisión y corrección de código.
- Desarrollo de estilos CSS.
- Preparación de pruebas de la API.
- Elaboración de documentación.

Las propuestas de código fueron revisadas, adaptadas e integradas durante el desarrollo. También se realizaron pruebas manuales para comprobar el funcionamiento de la aplicación.

## 9. Pruebas realizadas

Se comprobaron las siguientes funcionalidades:

- Conexión entre React y Express.
- Conexión con MongoDB Atlas.
- Registro de libros.
- Consulta de libros.
- Edición de libros.
- Eliminación de libros.
- Búsqueda por título y autor.
- Filtrado por estado de lectura.
- Actualización de estadísticas.

## 10. Estado del proyecto

La aplicación funciona localmente y las operaciones principales del CRUD han sido verificadas.

El despliegue y la entrega final quedan pendientes.
