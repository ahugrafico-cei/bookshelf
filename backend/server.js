import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import booksRouter from "./routes/books.js";

dotenv.config();

const servidor = express();

// Middlewares
servidor.use(cors());
servidor.use(express.json());

// Rutas
servidor.use("/api/books", booksRouter);

// Ruta principal
servidor.get("/", (peticion, respuesta) => {
    respuesta.json({
        mensaje: "API BookShelf funcionando correctamente"
    });
});

// Puerto
const PORT = process.env.PORT || 3000;

// Conexión a MongoDB e inicio del servidor
async function iniciarServidor() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB conectado correctamente");

        servidor.listen(PORT, () => {
            console.log(`Servidor BookShelf funcionando en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Error al iniciar el servidor:", error.message);
        process.exit(1);
    }
}

iniciarServidor();
