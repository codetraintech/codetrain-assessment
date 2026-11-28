import {
    getTotal,
    getActiveUsers,
    groupByCategory,
    capitalizeWords,
    fetchUserName,
    countWords,
} from "./utils";

describe("Task 2: JavaScript", () => {
    describe("getTotal", () => {
        test("1. multiplies price by quantity and adds everything up", () => {
            const cart = [
                { price: 10, quantity: 2 },
                { price: 5, quantity: 3 },
            ];
            expect(getTotal(cart)).toBe(35);
        });
        test("2. an empty cart is 0", () => {
            expect(getTotal([])).toBe(0);
        });
    });

    describe("getActiveUsers", () => {
        test("3. returns only the active users", () => {
            const users = [
                { name: "Ama", isActive: true },
                { name: "Kofi", isActive: false },
                { name: "Esi", isActive: true },
            ];
            expect(getActiveUsers(users).map((u) => u.name)).toEqual(["Ama", "Esi"]);
        });
        test("4. does not change the original users", () => {
            const users = [
                { name: "Ama", isActive: true },
                { name: "Kofi", isActive: false },
            ];
            getActiveUsers(users);
            expect(users[1].isActive).toBe(false);
        });
    });

    describe("groupByCategory", () => {
        test("5. keeps every product in its category", () => {
            const products = [
                { name: "Apple", category: "fruit" },
                { name: "Water", category: "drink" },
                { name: "Mango", category: "fruit" },
            ];
            const result = groupByCategory(products);
            expect(result.fruit.map((p) => p.name)).toEqual(["Apple", "Mango"]);
            expect(result.drink.map((p) => p.name)).toEqual(["Water"]);
        });
    });

    describe("capitalizeWords", () => {
        test("6. capitalises every word", () => {
            expect(capitalizeWords("ama mensah")).toBe("Ama Mensah");
        });
        test("7. fixes the rest of each word and extra spaces", () => {
            expect(capitalizeWords("  kOFI   aDDO ")).toBe("Kofi Addo");
        });
        test("8. empty or non-text input gives an empty string", () => {
            expect(capitalizeWords("")).toBe("");
            expect(capitalizeWords(null)).toBe("");
        });
    });

    describe("fetchUserName", () => {
        test("9. returns the name when the request works", async () => {
            const fakeFetch = async () => ({ ok: true, json: async () => ({ name: "Ama" }) });
            await expect(fetchUserName(1, fakeFetch)).resolves.toBe("Ama");
        });
        test("10. returns Unknown when the response is not ok", async () => {
            const fakeFetch = async () => ({ ok: false, json: async () => ({}) });
            await expect(fetchUserName(1, fakeFetch)).resolves.toBe("Unknown");
        });
        test("11. returns Unknown when the request throws", async () => {
            const fakeFetch = async () => {
                throw new Error("network down");
            };
            await expect(fetchUserName(1, fakeFetch)).resolves.toBe("Unknown");
        });
    });

    describe("countWords (finish the function)", () => {
        test("12. counts words ignoring capitals", () => {
            expect(countWords("Hi hi there")).toEqual({ hi: 2, there: 1 });
        });
        test("13. ignores punctuation", () => {
            expect(countWords("Wow! wow, WOW.")).toEqual({ wow: 3 });
        });
        test("14. empty text gives an empty object", () => {
            expect(countWords("")).toEqual({});
        });
    });
});
