
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    year: {
        type: Number
    },
    available: {
        type: Boolean,
        default: true
    }
});

const Book = mongoose.model("Book", bookSchema);

module.exports = { Book };