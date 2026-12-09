//create server
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import { mybook } from "./BooksSchema.js";

const app = express();
//middleware to turn JSON into JS object
app.use(express.json());

import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const url = process.env.MONGODB_URI;

const connectToMongoDB = async () => {
    try {
        await mongoose.connect(url);
        console.log("You successfully connected to MongoDB!");
    } catch (err) {
        console.log("MongoDB connection failed:", err.message);
        throw err;
    }
};

app.use(express.json());

export async function disconnectFromMongoDB() {
    await mongoose.disconnect();
}

// // //data in arrays untill we make a database
// let books = [
//     { id: 1, title: "1984", author: "George Orwell", year: 1949, available: true },
//     { id: 2, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true },
// ];

// // let nextId = 3;

app.get("/books", async (req, res) => {
    try {
        const books = await mybook.find();
        res.json(books);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// //Get one book
// app.get("/books/:id", (req, res) => {
//     const book = books.find((b) => b.id === Number(req.params.id));
//     if (!book) {
//         return res.status(404).json({ error: "Book not found" });
//     }
//     res.json(book);
// });

// //Add a bookP
// app.post("/books", (req, res) => {
//     const { title, author, year } = req.body;
//     if (!title || !author) {
//         return res.status(400).json({ error: "title and author are required" });
//     }
//     const newBook = { id: nextId, title, author, year, available: true };
//     nextId++;
//     books.push(newBook);
//     res.status(201).json(newBook);
// });

// //Delete a book
// app.delete("/books/:id", (req, res) => {
//     //returns the index of the book in the array or -1 if not found
//     const index = books.findIndex((b) => b.id === Number(req.params.id));
//     if (index === -1) {
//         return res.status(404).json({ error: "Book not found" });
//     }
//     books.splice(index, 1); //removes the book from the array
//     res.json({ message: "Book deleted" });
// });

connectToMongoDB()
    .then(() => {
        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((error) => {
        console.log(error);
    });