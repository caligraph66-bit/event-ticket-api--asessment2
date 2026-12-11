const db = require("../db.json");

const getEvents = (req, res) => {
    res.status(200).json(db.events);
};

const getEvent = (req, res) => {
    const event = db.events.find(e => e.id == req.params.id);

    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
};

const createEvent = (req, res) => {
    const { title, venue, date, price, capacity } = req.body;

    if (!title || !venue || !date || price === undefined || capacity === undefined) {
        return res.status(400).json({
            message: "All event fields are required"
        });
    }

    const event = {
        id: db.events.length + 1,
        title: title,
        venue: venue,
        date: date,
        price: price,
        capacity: capacity
    };

    db.events.push(event);

    res.status(201).json(event);
};

const updateEvent = (req, res) => {
    const event = db.events.find(e => e.id == req.params.id);

    if (!event) {
        return res.status(404).json({ message: "Event not found" });
    }

    const { title, venue, date, price, capacity } = req.body;

    if (!title || !venue || !date || price === undefined || capacity === undefined) {
        return res.status(400).json({
            message: "All event fields are required"
        });
    }

    event.title = title;
    event.venue = venue;
    event.date = date;
    event.price = price;
    event.capacity = capacity;

    res.status(200).json(event);
};

const deleteEvent = (req, res) => {
    const index = db.events.findIndex(e => e.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Event not found" });
    }

    const deletedEvent = db.events.splice(index, 1);

    res.status(200).json(deletedEvent[0]);
};

module.exports = {
    getEvents,
    getEvent,
    createEvent,
    updateEvent,
    deleteEvent
};