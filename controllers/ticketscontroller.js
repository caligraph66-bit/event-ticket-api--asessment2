const db = require("../db.json");

const getTickets = (req, res) => {
    res.status(200).json(db.tickets);
};

const getTicket = (req, res) => {
    const ticket = db.tickets.find(t => t.id == req.params.id);

    if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
    }

    res.status(200).json(ticket);
};

const createTicket = (req, res) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                message: "A JSON request body is required. In Postman, select Body > raw > JSON."
            });
        }

        const { userId, eventId, quantity, status } = req.body;

        if (!userId || !eventId || !quantity || !status) {
            return res.status(400).json({
                message: "All ticket fields are required"
            });
        }

        const user = db.users.find(u => u.id == userId);
        const event = db.events.find(e => e.id == eventId);

        if (!user) {
            return res.status(400).json({
                message: "User does not exist"
            });
        }

        if (!event) {
            return res.status(400).json({
                message: "Event does not exist"
            });
        }

        if (status !== "booked" && status !== "cancelled") {
            return res.status(400).json({
                message: "Status must be booked or cancelled"
            });
        }

        const ticket = {
            id: db.tickets.length + 1,
            userId: userId,
            eventId: eventId,
            quantity: quantity,
            status: status
        };

        db.tickets.push(ticket);

        res.status(201).json(ticket);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create ticket",
            error: error.message
        });
    }
};

const updateTicket = (req, res) => {
    try {
        const ticket = db.tickets.find(t => t.id == req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                message: "A JSON request body is required. In Postman, select Body > raw > JSON."
            });
        }

        const { userId, eventId, quantity, status } = req.body;

        if (!userId || !eventId || !quantity || !status) {
            return res.status(400).json({
                message: "All ticket fields are required"
            });
        }

        const user = db.users.find(u => u.id == userId);
        const event = db.events.find(e => e.id == eventId);

        if (!user || !event) {
            return res.status(400).json({
                message: "User or event does not exist"
            });
        }

        if (status !== "booked" && status !== "cancelled") {
            return res.status(400).json({
                message: "Status must be booked or cancelled"
            });
        }

        ticket.userId = userId;
        ticket.eventId = eventId;
        ticket.quantity = quantity;
        ticket.status = status;

        res.status(200).json(ticket);
    } catch (error) {
        res.status(500).json({
            message: "Failed to update ticket",
            error: error.message
        });
    }
};

const deleteTicket = (req, res) => {
    const index = db.tickets.findIndex(t => t.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Ticket not found"
        });
    }

    const deletedTicket = db.tickets.splice(index, 1);

    res.status(200).json(deletedTicket[0]);
};

module.exports = {
    getTickets,
    getTicket,
    createTicket,
    updateTicket,
    deleteTicket
};