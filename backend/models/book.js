import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    genre: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["Pendiente", "Leyendo", "Leído"],
        default: "Pendiente"
    },
    cover: {
        type: String,
        default: ""
    }
});

const Book = mongoose.model("Book", bookSchema);

export default Book;