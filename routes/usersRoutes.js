const express = require("express");
const usersController = require("../controllers/usersController");
const authMiddleware = require("../middleware/authmiddleware");

const router = express.Router();

// Authentication
router.post("/register", usersController.registerUser);
router.post("/login", usersController.loginUser);

// Protected route — put this BEFORE /:id
router.get("/protected/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "You are authenticated!",
        user: req.user
    });
});

// Existing user routes
router.get("/", usersController.getUsers);
router.get("/:id", usersController.getUser);
router.post("/", usersController.createUser);
router.put("/:id", usersController.updateUser);
router.delete("/:id", usersController.deleteUser);

module.exports = router;