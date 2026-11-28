// Task 2 helper functions. Five of these have bugs. One is not written yet.

// Total cost of a cart: each item has a price and a quantity
export function getTotal(cart) {
    return cart.reduce((sum, item) => sum + item.price, 0);
}

// Only the users who are active. Must NOT change the original objects.
export function getActiveUsers(users) {
    return users.filter((user) => (user.isActive = true));
}

// { fruit: [..], drink: [..] } built from each product's category
export function groupByCategory(products) {
    const groups = {};
    for (const product of products) {
        groups[product.category] = [product];
    }
    return groups;
}

// Make the first letter of every word a capital: "ama mensah" -> "Ama Mensah"
export function capitalizeWords(text) {
    return text[0].toUpperCase() + text.slice(1);
}

// fetchFn(id) returns a Promise of { ok, json() }. Return the user's name,
// or "Unknown" if the request fails or the response is not ok.
export async function fetchUserName(id, fetchFn) {
    const response = await fetchFn(id);
    const user = await response.json();
    return user.name;
}

// FINISH THIS ONE: count how often each word appears, ignoring capital letters
// and punctuation.  countWords("Hi hi, there!") -> { hi: 2, there: 1 }
export function countWords(text) {
    // TODO
}
