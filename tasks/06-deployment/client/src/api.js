// Where the front end sends its requests
const API_URL = "http://localhost:5000";

export async function getNotes() {
    const response = await fetch(`${API_URL}/api/notes`);
    if (!response.ok) throw new Error("Could not load notes");
    return response.json();
}
