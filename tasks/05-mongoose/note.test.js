jest.mock("./models/Note", () => ({
    __esModule: true,
    default: {
        find: jest.fn(),
        findById: jest.fn(),
        create: jest.fn(),
        findByIdAndDelete: jest.fn(),
    },
}));

// The real schema, for the schema tests (it needs no database connection)
const RealNote = jest.requireActual("./models/Note").default;

import Note from "./models/Note";
import { getNotes, getNote, createNote, deleteNote } from "./controllers/noteController";

function fakeRes() {
    return {
        status: jest.fn().mockReturnThis(),
        json: jest.fn().mockReturnThis(),
        send: jest.fn().mockReturnThis(),
    };
}

beforeEach(() => jest.resetAllMocks());

// validate() resolves when the note is fine, and rejects with the problems when it is not
const problems = (note) => note.validate().then(() => null, (error) => error);

describe("Task 5: Mongoose schema", () => {
    test("1. a valid note passes, and gets its default values", async () => {
        const note = new RealNote({ title: "Buy bread" });
        expect(await problems(note)).toBeNull();
        expect(note.content).toBe("");
        expect(note.tags).toEqual([]);
        expect(note.priority).toBe("medium");
    });

    test("2. title is required", async () => {
        const error = await problems(new RealNote({}));
        expect(error.errors.title).toBeDefined();
    });

    test("3. title must be at least 3 characters", async () => {
        const error = await problems(new RealNote({ title: "Hi" }));
        expect(error.errors.title).toBeDefined();
    });

    test("4. title is trimmed", () => {
        const note = new RealNote({ title: "  Call Mum  " });
        expect(note.title).toBe("Call Mum");
    });

    test("5. priority must be low, medium or high", async () => {
        const error = await problems(new RealNote({ title: "Buy bread", priority: "urgent" }));
        expect(error.errors.priority).toBeDefined();
        expect(await problems(new RealNote({ title: "Buy bread", priority: "high" }))).toBeNull();
    });

    test("6. the schema adds createdAt and updatedAt automatically", () => {
        expect(RealNote.schema.options.timestamps).toBeTruthy();
    });
});

describe("Task 5: note controller", () => {
    test("7. getNotes sends the notes, newest first", async () => {
        const sort = jest.fn().mockResolvedValue([{ title: "A" }]);
        Note.find.mockReturnValue({ sort });
        const res = fakeRes();
        await getNotes({ query: {} }, res);
        expect(Note.find).toHaveBeenCalledWith({});
        expect(sort).toHaveBeenCalledWith({ createdAt: -1 });
        expect(res.json).toHaveBeenCalledWith([{ title: "A" }]);
    });

    test("8. getNotes filters by ?priority=", async () => {
        Note.find.mockReturnValue({ sort: jest.fn().mockResolvedValue([]) });
        await getNotes({ query: { priority: "high" } }, fakeRes());
        expect(Note.find).toHaveBeenCalledWith({ priority: "high" });
    });

    test("9. getNote sends one note", async () => {
        Note.findById.mockResolvedValue({ title: "A" });
        const res = fakeRes();
        await getNote({ params: { id: "1" } }, res);
        expect(res.json).toHaveBeenCalledWith({ title: "A" });
    });

    test("10. getNote answers 404 when there is no such note", async () => {
        Note.findById.mockResolvedValue(null);
        const res = fakeRes();
        await getNote({ params: { id: "1" } }, res);
        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: "Note not found" });
    });

    test("11. getNote answers 400 for a badly formed id (CastError)", async () => {
        const castError = Object.assign(new Error("Cast failed"), { name: "CastError" });
        Note.findById.mockRejectedValue(castError);
        const res = fakeRes();
        await getNote({ params: { id: "abc" } }, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: "Invalid id" });
    });

    test("12. createNote answers 201 with the new note", async () => {
        Note.create.mockResolvedValue({ _id: "1", title: "Hello there" });
        const res = fakeRes();
        await createNote({ body: { title: "Hello there" } }, res);
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({ _id: "1", title: "Hello there" });
    });

    test("13. createNote answers 400 when validation fails", async () => {
        const validationError = Object.assign(new Error("Title is required"), { name: "ValidationError" });
        Note.create.mockRejectedValue(validationError);
        const res = fakeRes();
        await createNote({ body: {} }, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({ error: "Title is required" });
    });

    test("14. createNote only passes allowed fields to the database", async () => {
        Note.create.mockResolvedValue({});
        await createNote({ body: { title: "Hello there", isAdmin: true, _id: "hack" } }, fakeRes());
        const saved = Note.create.mock.calls[0][0];
        expect(saved).not.toHaveProperty("isAdmin");
        expect(saved).not.toHaveProperty("_id");
        expect(saved.title).toBe("Hello there");
    });

    test("15. deleteNote answers 204 when it deletes", async () => {
        Note.findByIdAndDelete.mockResolvedValue({ _id: "1" });
        const res = fakeRes();
        await deleteNote({ params: { id: "1" } }, res);
        expect(res.status).toHaveBeenCalledWith(204);
    });

    test("16. deleteNote answers 404 when there is nothing to delete", async () => {
        Note.findByIdAndDelete.mockResolvedValue(null);
        const res = fakeRes();
        await deleteNote({ params: { id: "1" } }, res);
        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: "Note not found" });
    });
});
