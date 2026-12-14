const nodemailer = require("nodemailer");

async function sendEmail(to, subject, message) {
    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
            user: process.env.ETHEREAL_USER,
            pass: process.env.ETHEREAL_PASS
        }
    });

    try {
        await transporter.verify();

        const info = await transporter.sendMail({
            from: `"Event Ticket API" <${process.env.ETHEREAL_USER}>`,
            to: to,
            subject: subject,
            text: message
        });

        console.log("Email sent successfully!");
        console.log("Message ID:", info.messageId);

        return info;
    } catch (error) {
        console.error("Email failed:");
        console.error(error.message);

        throw error;
    }
}

module.exports = {
    sendEmail
};