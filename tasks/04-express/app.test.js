import request from "supertest";
import { createApp } from "./app";

let app;
beforeEach(() => {
    app = createApp();
});

describe("Task 4: Express API", () => {
    test("1. GET /api/books returns all books", async () => {
        const res = await request(app).get("/api/books");
        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(2);
    });

    test("2. GET /api/books/1 returns one book", async () => {
        const res = await request(app).get("/api/books/1");
        expect(res.status).toBe(200);
        expect(res.body.title).toBe("Things Fall Apart");
    });

    test("3. GET a book that does not exist is a 404 with a JSON error", async () => {
        const res = await request(app).get("/api/books/99");
        expect(res.status).toBe(404);
        expect(res.body).toEqual({ error: "Book not found" });
    });

    test("4. GET /api/books/search?title= finds books by part of the title", async () => {
        const res = await request(app).get("/api/books/search?title=things");
        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(1);
        expect(res.body[0].author).toBe("Chinua Achebe");
    });

    test("5. POST creates a book and answers 201", async () => {
        const res = await request(app)
            .post("/api/books")
            .send({ title: "Americanah", author: "Chimamanda Adichie" });
        expect(res.status).toBe(201);
        expect(res.body).toMatchObject({ id: 3, title: "Americanah" });
        const list = await request(app).get("/api/books");
        expect(list.body).toHaveLength(3);
    });

    test("6. POST without a title is a 400 and does not add anything", async () => {
        const res = await request(app).post("/api/books").send({ author: "Nobody" });
        expect(res.status).toBe(400);
        expect(res.body).toEqual({ error: "title is required" });
        const list = await request(app).get("/api/books");
        expect(list.body).toHaveLength(2);
    });

    test("7. POST with broken JSON is a 400 JSON error (not an HTML page)", async () => {
        const res = await request(app)
            .post("/api/books")
            .set("Content-Type", "application/json")
            .send('{"title": "Broken');
        expect(res.status).toBe(400);
        expect(res.headers["content-type"]).toMatch(/json/);
        expect(typeof res.body.error).toBe("string");
    });

    test("8. PUT changes a book", async () => {
        const res = await request(app).put("/api/books/2").send({ title: "Homegoing (new)" });
        expect(res.status).toBe(200);
        expect(res.body.title).toBe("Homegoing (new)");
        expect(res.body.author).toBe("Yaa Gyasi");
    });

    test("9. PUT on a missing book is a 404", async () => {
        const res = await request(app).put("/api/books/99").send({ title: "x" });
        expect(res.status).toBe(404);
    });

    test("10. DELETE removes the book and answers 204", async () => {
        const res = await request(app).delete("/api/books/1");
        expect(res.status).toBe(204);
        const after = await request(app).get("/api/books/1");
        expect(after.status).toBe(404);
    });

    test("11. an unknown URL gives a 404 JSON error", async () => {
        const res = await request(app).get("/api/magazines");
        expect(res.status).toBe(404);
        expect(res.headers["content-type"]).toMatch(/json/);
        expect(res.body.error).toMatch(/not found/i);
    });
});
