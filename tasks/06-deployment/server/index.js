import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
const JWT_SECRET = "supersecret123";

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

mongoose
    .connect("mongodb+srv://admin:MyP4ssw0rd@cluster0.abcde.mongodb.net/notes")
    .then(() => {
        console.log("Database connected with password MyP4ssw0rd");
        app.listen(3000, () => console.log("Server running on port 3000"));
    })
    .catch((error) => {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    });
