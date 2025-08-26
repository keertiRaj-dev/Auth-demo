// local auth to support Sign-Up -> Login flow
const KEY = "__users__";


function read() {
    try {
        return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
        return [];
    }
}
function write(users) {
    localStorage.setItem(KEY, JSON.stringify(users));
}


export function registerUser({ name, username, email, phone, password }) {
    const users = read();
    if (users.some((u) => u.username === username)) {
        throw new Error("Username already exists");
    }
    if (users.some((u) => u.email === email)) {
        throw new Error("Email already exists");
    }
    const user = { name, username, email, phone, password };
    users.push(user);
    write(users);
    return user;
}


export function authenticate({ username, password }) {
    const users = read();
    const found = users.find((u) => u.username === username && u.password === password);
    if (!found) throw new Error("Invalid credentials");
    return found;
}