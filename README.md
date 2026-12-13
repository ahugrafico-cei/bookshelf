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
- Render
- Vercel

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

## 5. Instalación y ejecución local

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

La API utiliza la siguiente dirección base en local:

`http://localhost:3000/api/books`

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/books | Obtener libros |
| POST | /api/books | Registrar libro |
| PUT | /api/books/:id | Actualizar libro |
| DELETE | /api/books/:id | Eliminar libro |

## 7. Modelo de datos

Cada libro contiene:

- `title`: título.
- `author`: autor.
- `genre`: género.
- `year`: año de publicación.
- `status`: estado de lectura.
- `cover`: URL opcional de portada.

Los estados disponibles son:
- Pendiente
- Leyendo
- Leído

## 8. Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo.

La IA sirvió como asistente para planificar el proyecto, resolver dudas técnicas, revisar código, identificar posibles errores y preparar la documentación.

### Correcciones y validaciones manuales

Las propuestas de la IA no se incorporaron automáticamente. Durante el desarrollo se revisaron y adaptaron las soluciones para ajustarlas a la estructura y necesidades de BookShelf.

Se realizaron pruebas manuales para comprobar la conexión entre React, Express y MongoDB Atlas. También se verificaron las operaciones de creación, consulta, edición y eliminación de libros.

Cuando aparecieron problemas de implementación o configuración, se revisó el código y se realizaron ajustes antes de continuar.

### Decisiones y aprendizajes

El uso de IA permitió avanzar en la resolución de dudas técnicas y comprender mejor la comunicación entre frontend, backend y base de datos.

Se decidió mantener una arquitectura sencilla, separar las responsabilidades del frontend y backend y utilizar MongoDB Atlas para almacenar los libros de forma persistente.

El desarrollo permitió reforzar conocimientos de React, Node.js, Express, Mongoose, operaciones CRUD, conexión con bases de datos y despliegue de aplicaciones web.

## 9. Pruebas realizadas

Se comprobaron las siguientes funcionalidades:

- Conexión entre React y la API.
- Conexión con MongoDB Atlas.
- Registro de libros.
- Consulta de libros.
- Edición de libros.
- Eliminación de libros.
- Búsqueda por título y autor.
- Filtrado por estado de lectura.
- Actualización de estadísticas.
- Persistencia de los datos después de las operaciones realizadas.

También se verificó el funcionamiento de la aplicación desplegada en producción.

## 10. Despliegue

El proyecto está publicado en las siguientes plataformas:

- **Frontend (Vercel):** https://bookshelf-red-one.vercel.app
- **Backend (Render):** https://bookshelf-4jpe.onrender.com
- **Repositorio GitHub:** https://github.com/ahugrafico-cei/bookshelf

La base de datos está alojada en MongoDB Atlas y conectada al backend desplegado.

## 11. Estado del proyecto

BookShelf está desarrollado y desplegado. El frontend se comunica con la API y las operaciones principales del CRUD han sido verificadas en producción, comprobando que los cambios se guardan en MongoDB Atlas.

El repositorio incluye los archivos de código, configuración, pruebas y documentación del proyecto.