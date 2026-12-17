const db = require("../db.json");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "event_ticket_secret";

async function registerUser(username, email, password) {
    if (db.users.find(u => u.email === email)) {
        throw new Error("Email already exists");
    }

    const user = {
        id: db.users.length + 1,
        username: username,
        email: email,
        password: password
    };

    db.users.push(user);
    return user;
}

async function loginUser(email, password) {
    const user = db.users.find(u => u.email === email);

    if (!user || user.password !== password) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
        {
            user_id: user.id,
            username: user.username,
            email: user.email
        },
        JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );

    return {
        message: "Login successful",
        token: token,
        user: {
            user_id: user.id,
            username: user.username,
            email: user.email
        }
    };
}

module.exports = {
    registerUser,
    loginUser
};