import mongoose from "mongoose";

// TODO: finish this schema. See the README for the rules.
const noteSchema = new mongoose.Schema({
    title: String,
    content: String,
});

export default mongoose.model("Note", noteSchema);
