/**
 * @jest-environment jsdom
 */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");
const classesOf = (el) => (el ? el.className.split(/\s+/) : []);

describe("Task 1: HTML and Tailwind", () => {
    test("1. page has a language and a viewport meta tag", () => {
        expect(doc.documentElement.getAttribute("lang")).toBeTruthy();
        const viewport = doc.querySelector('meta[name="viewport"]');
        expect(viewport).not.toBeNull();
        expect(viewport.getAttribute("content")).toMatch(/width=device-width/);
    });

    test("2. page uses semantic landmarks: header, nav, main and footer", () => {
        ["header", "nav", "main", "footer"].forEach((tag) => {
            expect(doc.querySelector(tag)).not.toBeNull();
        });
    });

    test("3. page has exactly one h1", () => {
        expect(doc.querySelectorAll("h1").length).toBe(1);
    });

    test("4. every image has a non-empty alt text", () => {
        const images = [...doc.querySelectorAll("img")];
        expect(images.length).toBeGreaterThanOrEqual(3);
        images.forEach((img) => {
            expect((img.getAttribute("alt") || "").trim()).not.toBe("");
        });
    });

    test("5. every form input has a label connected with for and id", () => {
        const inputs = [...doc.querySelectorAll("form input")];
        expect(inputs.length).toBeGreaterThanOrEqual(2);
        inputs.forEach((input) => {
            expect(input.id).toBeTruthy();
            expect(doc.querySelector(`label[for="${input.id}"]`)).not.toBeNull();
        });
    });

    test("6. the menu grid is one column on phones and three from the md breakpoint", () => {
        const grid = [...doc.querySelectorAll("div")].find((d) => classesOf(d).includes("grid"));
        expect(grid).toBeDefined();
        expect(classesOf(grid)).toContain("grid-cols-1");
        expect(classesOf(grid)).toContain("md:grid-cols-3");
    });

    test("7. the menu items are article elements (at least 3)", () => {
        expect(doc.querySelectorAll("main article").length).toBeGreaterThanOrEqual(3);
    });

    test("8. the submit button is a real button with a background colour and a hover colour", () => {
        const button = doc.querySelector('form button[type="submit"]');
        expect(button).not.toBeNull();
        const classes = classesOf(button);
        expect(classes.some((c) => c.startsWith("bg-"))).toBe(true);
        expect(classes.some((c) => c.startsWith("hover:bg-"))).toBe(true);
    });
});
