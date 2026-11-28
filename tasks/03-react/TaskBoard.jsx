import { useState } from "react";

// A small task board: add tasks, tick them off, and filter the list.
export default function TaskBoard({ initialTasks = [] }) {
    const [tasks, setTasks] = useState(initialTasks);
    const [text, setText] = useState("");
    // TODO: add state for the filter ("all", "active" or "done")

    function addTask(event) {
        event.preventDefault();
        // TODO: trim the text, ignore it if it is empty, add the task, clear the input
    }

    function toggleTask(id) {
        const task = tasks.find((t) => t.id === id);
        task.done = !task.done;
        setTasks(tasks);
    }

    return (
        <div>
            <h1>Task Board</h1>

            <form onSubmit={addTask}>
                <label htmlFor="new-task">New task</label>
                <input id="new-task" />
                <button type="submit">Add</button>
            </form>

            {/* TODO: three buttons: All, Active, Done. Clicking one changes the filter. */}

            <ul>
                {tasks.map((task) => (
                    <li key={task.id} className={task.done ? "done" : ""}>
                        <label>
                            <input
                                type="checkbox"
                                checked={task.done}
                                onChange={() => toggleTask(task.id)}
                            />
                            {task.text}
                        </label>
                    </li>
                ))}
            </ul>

            <p>{tasks.length} tasks left</p>
        </div>
    );
}
