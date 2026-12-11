const express = require("express");

const usersRoutes = require("./routes/usersRoutes");
const eventsRoutes = require("./routes/eventsRoutes");
const ticketsRoutes = require("./routes/ticketsRoutes");

const app = express();

app.use(express.json());

app.use("/api/users", usersRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/tickets", ticketsRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Event Ticketing API is working"
    });
});

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});