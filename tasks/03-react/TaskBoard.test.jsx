/**
 * @jest-environment jsdom
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskBoard from "./TaskBoard";

const initial = [
    { id: "a", text: "Buy bread", done: false },
    { id: "b", text: "Read chapter 4", done: true },
    { id: "c", text: "Call Mum", done: false },
];

async function addTask(user, text) {
    await user.type(screen.getByLabelText("New task"), text);
    await user.click(screen.getByRole("button", { name: "Add" }));
}

describe("Task 3: React TaskBoard", () => {
    test("1. shows the heading and the starting tasks", () => {
        render(<TaskBoard initialTasks={initial} />);
        expect(screen.getByRole("heading", { name: "Task Board" })).toBeInTheDocument();
        expect(screen.getByText("Buy bread")).toBeInTheDocument();
        expect(screen.getByText("Call Mum")).toBeInTheDocument();
    });

    test("2. adding a task shows it in the list", async () => {
        const user = userEvent.setup();
        render(<TaskBoard />);
        await addTask(user, "Wash the car");
        expect(screen.getByText("Wash the car")).toBeInTheDocument();
    });

    test("3. the input is cleared after adding", async () => {
        const user = userEvent.setup();
        render(<TaskBoard />);
        await addTask(user, "Wash the car");
        expect(screen.getByLabelText("New task")).toHaveValue("");
    });

    test("4. empty or space-only tasks are not added", async () => {
        const user = userEvent.setup();
        render(<TaskBoard />);
        await user.click(screen.getByRole("button", { name: "Add" }));
        await addTask(user, "   ");
        expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    });

    test("5. extra spaces around a new task are trimmed", async () => {
        const user = userEvent.setup();
        render(<TaskBoard />);
        await addTask(user, "   Plan the weekend   ");
        expect(screen.getByText("Plan the weekend")).toBeInTheDocument();
    });

    test("6. ticking a task gives its list item the done class", async () => {
        const user = userEvent.setup();
        render(<TaskBoard initialTasks={initial} />);
        await user.click(screen.getByLabelText("Buy bread"));
        expect(screen.getByText("Buy bread").closest("li")).toHaveClass("done");
    });

    test("7. ticking a done task again makes it active", async () => {
        const user = userEvent.setup();
        render(<TaskBoard initialTasks={initial} />);
        await user.click(screen.getByLabelText("Read chapter 4"));
        expect(screen.getByText("Read chapter 4").closest("li")).not.toHaveClass("done");
    });

    test("8. shows how many tasks are left", () => {
        render(<TaskBoard initialTasks={initial} />);
        expect(screen.getByText("2 tasks left")).toBeInTheDocument();
    });

    test("9. the count updates and uses the singular for one task", async () => {
        const user = userEvent.setup();
        render(<TaskBoard initialTasks={initial} />);
        await user.click(screen.getByLabelText("Buy bread"));
        expect(screen.getByText("1 task left")).toBeInTheDocument();
    });

    test("10. the Done filter shows only finished tasks", async () => {
        const user = userEvent.setup();
        render(<TaskBoard initialTasks={initial} />);
        await user.click(screen.getByRole("button", { name: "Done" }));
        expect(screen.getByText("Read chapter 4")).toBeInTheDocument();
        expect(screen.queryByText("Buy bread")).not.toBeInTheDocument();
    });

    test("11. the Active filter shows only unfinished tasks, and All shows everything", async () => {
        const user = userEvent.setup();
        render(<TaskBoard initialTasks={initial} />);
        await user.click(screen.getByRole("button", { name: "Active" }));
        expect(screen.queryByText("Read chapter 4")).not.toBeInTheDocument();
        expect(screen.getByText("Call Mum")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "All" }));
        expect(screen.getAllByRole("listitem")).toHaveLength(3);
    });
});
