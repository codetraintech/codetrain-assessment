import Note from "../models/Note";

// GET /notes?priority=high   newest first
export async function getNotes(req, res) {
    try {
        const notes = await Note.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
}

// GET /notes/:id
export async function getNote(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        res.json(note);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
}

// POST /notes   only title, content, tags and priority are allowed
export async function createNote(req, res) {
    try {
        const note = await Note.create(req.body);
        res.json(note);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
}

// DELETE /notes/:id
// TODO: write and export deleteNote
