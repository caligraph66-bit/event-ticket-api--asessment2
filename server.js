const express = require("express");
const cors = require("cors");

const usersRoutes = require("./routes/usersRoutes");
const eventsRoutes = require("./routes/eventsRoutes");
const ticketsRoutes = require("./routes/ticketsRoutes");
const productsRoutes = require("./routes/productsRoutes");
const categoriesRoutes = require("./routes/categoriesRoutes");
const reviewsRoutes = require("./routes/reviewsRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", usersRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/tickets", ticketsRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/reviews", reviewsRoutes);

// Home
app.get("/", (req, res) => {
    res.json({
        message: "Event Ticketing API is working"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});