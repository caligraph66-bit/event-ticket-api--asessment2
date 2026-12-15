const db = require("../db.json");
const usersService = require("../services/usersservice");

// GET all users
const getUsers = (req, res) => {
    res.status(200).json(db.users);
};

// GET one user
const getUser = (req, res) => {
    const user = db.users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json(user);
};

// CREATE user using db.json
const createUser = (req, res) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                message: "A JSON request body is required. In Postman, select Body > raw > JSON."
            });
        }

        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const user = {
            id: db.users.length + 1,
            name: name,
            email: email
        };

        db.users.push(user);

        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create user",
            error: error.message
        });
    }
};

// UPDATE user
const updateUser = (req, res) => {
    try {
        const user = db.users.find(u => u.id == req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                message: "A JSON request body is required. In Postman, select Body > raw > JSON."
            });
        }

        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        user.name = name;
        user.email = email;

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({
            message: "Failed to update user",
            error: error.message
        });
    }
};

// DELETE user
const deleteUser = (req, res) => {
    const index = db.users.findIndex(u => u.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const deletedUser = db.users.splice(index, 1);

    res.status(200).json(deletedUser[0]);
};

// REGISTER using PostgreSQL
const registerUser = async (req, res) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                message: "A JSON request body is required. In Postman, select Body > raw > JSON."
            });
        }

        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Username, email and password are required"
            });
        }

        const user = await usersService.registerUser(
            username,
            email,
            password
        );

        res.status(201).json({
            message: "User registered successfully",
            user: user
        });

    } catch (error) {
        console.error(error.message);

        res.status(400).json({
            message: error.message
        });
    }
};

// LOGIN using PostgreSQL + JWT
const loginUser = async (req, res) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                message: "A JSON request body is required. In Postman, select Body > raw > JSON."
            });
        }

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const result = await usersService.loginUser(
            email,
            password
        );

        res.status(200).json(result);

    } catch (error) {
        console.error(error.message);

        res.status(401).json({
            message: error.message
        });
    }
};

module.exports = {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    registerUser,
    loginUser
};