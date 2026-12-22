//create server
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
//middleware to turn JSON into JS object
app.use(express.json());

const url = process.env.MONGO_URI;

const connectToMongoDB = async () => {
    try {
        await mongoose.connect(url);
        console.log("You successfully connected to MongoDB!");
    } catch (err) {
        console.log("MongoDB connection failed:", err.message);
        throw err;
    }
};

app.use("/books", bookRoutes);

connectToMongoDB()
    .then(() => {
       const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log(error);
    });