# AGENTS.md – BookShelf

## 1. Objetivo del proyecto

Desarrollar BookShelf, una aplicación web Full Stack para gestionar una biblioteca personal de libros mediante una interfaz React conectada a una API REST y una base de datos MongoDB Atlas.

## 2. Tecnologías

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
- Google Stitch
- ChatGPT
- Render
- Vercel

## 3. Estructura del proyecto

```text
bookshelf/
│
├── backend/
│   ├── models/
│   │   └── book.js
│   ├── routes/
│   │   └── books.js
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

## 4. Reglas de desarrollo

- Mantener una estructura organizada y sencilla.
- Utilizar JavaScript con módulos ES.
- Separar modelos, rutas y servidor en el backend.
- Utilizar componentes y estados de React en el frontend.
- Mantener la comunicación entre frontend y backend mediante Fetch API.
- Utilizar MongoDB Atlas para almacenar los libros.
- Gestionar errores en las operaciones de la API.
- No exponer credenciales ni datos sensibles.
- Utilizar variables de entorno para la configuración.

## 5. Modelo de datos

La colección `books` almacena documentos con los siguientes campos:

- `title`: título del libro.
- `author`: autor.
- `genre`: género literario.
- `year`: año de publicación.
- `status`: estado de lectura.
- `cover`: URL opcional de portada.

Estados permitidos:
- Pendiente
- Leyendo
- Leído

## 6. Diseño visual

La interfaz sigue la identidad visual definida en Google Stitch.

- Color principal: #F47B20.
- Color de interacción: #E57011.
- Fondo principal: #FFFFFF.
- Fondo secundario: #F7F7F7.
- Tipografía de títulos: Poppins.
- Tipografía de textos: Inter.

## 7. Funcionalidades

- Crear libros.
- Consultar el catálogo.
- Actualizar libros.
- Eliminar libros.
- Buscar por título o autor.
- Filtrar por estado de lectura.
- Mostrar estadísticas de la biblioteca.

## 8. Ejecución del proyecto

### Backend

Desde la carpeta backend:

```bash
npm install
npm run dev
```

Servidor local:
http://localhost:3000

### Frontend

Desde la carpeta frontend:

```bash
npm install
npm run dev
```

Aplicación local:
http://localhost:5173

## 9. Seguridad

- Las credenciales de MongoDB deben permanecer en `.env`.
- El archivo `.env` no debe publicarse en GitHub.
- El archivo `.env.example` debe contener únicamente valores de ejemplo.
- No incluir contraseñas ni URI reales en la documentación.

## 10. Despliegue

- Frontend: https://bookshelf-red-one.vercel.app
- Backend: https://bookshelf-4jpe.onrender.com
- Repositorio: https://github.com/ahugrafico-cei/bookshelf

La base de datos está alojada en MongoDB Atlas y conectada al backend desplegado.

## 11. Estado del proyecto

El backend, frontend y conexión con MongoDB Atlas están implementados. Las operaciones CRUD, búsqueda y filtros han sido comprobados localmente y en producción.

El repositorio remoto está creado y el proyecto se encuentra desplegado en Render y Vercel. Queda pendiente la revisión final de los requisitos y la entrega en Classroom.