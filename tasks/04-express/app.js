import express from "express";
import cors from "cors";

// Builds a fresh app each time (so every test starts with the same two books)
export function createApp() {
    const app = express();

    app.use(cors());

    let books = [
        { id: 1, title: "Things Fall Apart", author: "Chinua Achebe" },
        { id: 2, title: "Homegoing", author: "Yaa Gyasi" },
    ];
    let nextId = 3;

    function httpError(status, message) {
        const error = new Error(message);
        error.status = status;
        return error;
    }

    app.get("/api/books", (req, res) => {
        res.json(books);
    });

    app.get("/api/books/:id", (req, res) => {
        const book = books.find((b) => b.id === req.params.id);
        res.json(book);
    });

    app.get("/api/books/search", (req, res) => {
        const title = String(req.query.title || "").toLowerCase();
        res.json(books.filter((book) => book.title.toLowerCase().includes(title)));
    });

    app.post("/api/books", (req, res, next) => {
        const { title, author } = req.body;
        if (!title) {
            res.status(400).json({ error: "title is required" });
        }

        const book = { id: nextId, title, author };
        nextId = nextId + 1;
        books.push(book);
        res.json(book);
    });

    app.put("/api/books/:id", (req, res, next) => {
        const book = books.find((b) => b.id === Number(req.params.id));
        if (!book) return next(httpError(404, "Book not found"));

        const { title, author } = req.body;
        book.title = title;
        if (author) book.author = author;
        res.json(book);
    });

    app.delete("/api/books/:id", (req, res, next) => {
        const id = Number(req.params.id);
        if (!books.some((b) => b.id === id)) return next(httpError(404, "Book not found"));

        books.filter((b) => b.id !== id);
        res.status(204).send();
    });

    // Error handler
    app.use((err, req, res) => {
        const status = err.status || 500;
        res.status(status).json({ error: err.message });
    });

    return app;
}
