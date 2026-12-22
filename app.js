import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.use("/books", bookRoutes);

export default app;