# PLAN – BookShelf

## 1. Descripción del proyecto

BookShelf es una aplicación web Full Stack para gestionar una biblioteca personal de libros.

Permite registrar libros, consultar el catálogo, modificar información y eliminar registros. También permite buscar libros por título o autor y filtrar según su estado de lectura.

## 2. Objetivo

Desarrollar una aplicación Full Stack utilizando React, Node.js, Express y MongoDB Atlas, conectando el frontend con una API REST para gestionar la información de los libros.

## 3. Tecnologías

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

### Herramientas de desarrollo y despliegue
- Visual Studio Code
- Git y GitHub
- Google Stitch
- ChatGPT
- Render
- Vercel

## 4. Funcionalidades

- Registrar libros.
- Mostrar el catálogo de libros.
- Editar información de los libros.
- Eliminar libros.
- Buscar libros por título o autor.
- Filtrar por estado de lectura.
- Consultar estadísticas de la biblioteca.
- Gestionar estados: Pendiente, Leyendo y Leído.
- Añadir URL opcional de portada.

## 5. Modelo de datos

Cada libro tendrá:
- Título.
- Autor.
- Género.
- Año de publicación.
- Estado de lectura.
- URL de portada (opcional).

## 6. Diseño

Se implementó el diseño preparado en Google Stitch.

Identidad visual:
- Color principal: #F47B20.
- Color de interacción: #E57011.
- Fondo principal: #FFFFFF.
- Fondo secundario: #F7F7F7.
- Tipografía de títulos: Poppins.
- Tipografía de textos: Inter.

## 7. Desarrollo

1. Configuración del proyecto.
2. Desarrollo del backend.
3. Configuración de MongoDB Atlas.
4. Implementación del CRUD.
5. Desarrollo del frontend.
6. Conexión con la API REST.
7. Pruebas de integración.
8. Despliegue.
9. Documentación y entrega.

## 8. Estado actual

El backend y el frontend están implementados y conectados con MongoDB Atlas. Las operaciones CRUD, la búsqueda y los filtros se han probado tanto localmente como en producción.

El backend está desplegado en Render y el frontend en Vercel. La aplicación permite gestionar libros y comprobar la persistencia de los datos en MongoDB Atlas.

El proyecto cuenta con un repositorio en GitHub y documentación técnica. Queda pendiente la revisión final de los requisitos y la entrega en Classroom.