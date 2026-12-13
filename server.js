const express = require("express");

const usersRoutes = require("./routes/usersRoutes");
const eventsRoutes = require("./routes/eventsRoutes");
const ticketsRoutes = require("./routes/ticketsRoutes");
const productsRoutes = require("./routes/productsRoutes");
const categoriesRoutes = require("./routes/categoriesRoutes");
const reviewsRoutes = require("./routes/reviewsRoutes");

console.log("users:", typeof usersRoutes);
console.log("events:", typeof eventsRoutes);
console.log("tickets:", typeof ticketsRoutes);
console.log("products:", typeof productsRoutes);
console.log("categories:", typeof categoriesRoutes);
console.log("reviews:", typeof reviewsRoutes);

const app = express();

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

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});