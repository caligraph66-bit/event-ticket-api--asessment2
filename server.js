require("dotenv").config();
const express = require("express");
const cors = require("cors");

const usersRoutes = require("./routes/usersRoutes");
const eventsRoutes = require("./routes/eventsRoutes");
const ticketsRoutes = require("./routes/ticketsRoutes");
const productsRoutes = require("./routes/productsRoutes");
const categoriesRoutes = require("./routes/categoriesRoutes");
const reviewsRoutes = require("./routes/reviewsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", usersRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/tickets", ticketsRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/reviews", reviewsRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Event Ticketing API is working"
    });
});

// Global error handler — returns JSON instead of HTML crashes
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err.message);
    res.status(500).json({
        message: "Internal server error",
        error: err.message
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});