
import express from "express";
import Book from "../BooksSchema.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ error: "Book not found" });
        }
        res.json(book);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { title, author, year } = req.body;
        if (!title || !author) {
            return res.status(400).json({ error: "title and author are required" });
        }
        const newBook = new Book({ title, author, year });
        await newBook.save();
        res.status(201).json(newBook);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { title, author, year, available } = req.body;
        const bookupdated = await Book.findByIdAndUpdate(
            req.params.id, { title, author, year, available }, { new: true })
        if (!bookupdated) {
            return res.status(404).json({ error: "Book not found" });
        }
        res.json(bookupdated);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const bookdeleted = await Book.findByIdAndDelete(req.params.id);
        if (!bookdeleted) {
            return res.status(404).json({ error: "Book not found" });
        }
        res.status(200).json({ message: "Book deleted", book: bookdeleted });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;