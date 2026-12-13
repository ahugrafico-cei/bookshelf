import express from "express";
import mongoose from "mongoose";
import Book from "../models/book.js";

const router = express.Router();

// Obtener todos los libros
router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        console.error("Error GET:", error);
        res.status(500).json({
            mensaje: "Error al obtener los libros",
            error: error.message
        });
    }
});

// Registrar un libro
router.post("/", async (req, res) => {
    try {
        const newBook = new Book(req.body);
        const savedBook = await newBook.save();
        res.status(201).json(savedBook);
    } catch (error) {
        console.error("Error POST:", error);
        res.status(400).json({
            mensaje: "Error al registrar el libro",
            error: error.message
        });
    }
});

// Editar un libro
router.put("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                mensaje: "ID de libro no válido"
            });
        }

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedBook) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json(updatedBook);

    } catch (error) {
        console.error("Error PUT:", error);
        res.status(400).json({
            mensaje: "Error al actualizar el libro",
            error: error.message
        });
    }
});

// Eliminar un libro
router.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                mensaje: "ID de libro no válido"
            });
        }

        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro eliminado correctamente"
        });

    } catch (error) {
        console.error("Error DELETE:", error);
        res.status(400).json({
            mensaje: "Error al eliminar el libro",
            error: error.message
        });
    }
});

export default router;

