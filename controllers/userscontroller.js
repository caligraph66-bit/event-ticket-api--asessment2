const db = require("../db.json");

const getUsers = (req, res) => {
    res.status(200).json(db.users);
};

const getUser = (req, res) => {
    const user = db.users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
};

const createUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    const user = {
        id: db.users.length + 1,
        name: name,
        email: email
    };

    db.users.push(user);

    res.status(201).json(user);
};

const updateUser = (req, res) => {
    const user = db.users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Name and email are required" });
    }

    user.name = name;
    user.email = email;

    res.status(200).json(user);
};

const deleteUser = (req, res) => {
    const index = db.users.findIndex(u => u.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    const deletedUser = db.users.splice(index, 1);

    res.status(200).json(deletedUser[0]);
};

module.exports = {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
};