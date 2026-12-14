require("dotenv").config();

const nodemailer = require("nodemailer");

async function sendEmail() {
    try {
        const transporter = nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false,
            auth: {
                user: process.env.ETHEREAL_USER,
                pass: process.env.ETHEREAL_PASS
            }
        });

        const info = await transporter.sendMail({
            from: `"Event Ticket API" <${process.env.ETHEREAL_USER}>`,
            to: "test@example.com",
            subject: "Test Email from Event Ticket API",
            text: "Hello! Your Event Ticket API email system is working!"
        });

        console.log("Email sent successfully!");
        console.log("Message ID:", info.messageId);

        console.log(
            "Preview URL:",
            nodemailer.getTestMessageUrl(info)
        );

    } catch (error) {
        console.error("Email failed:");
        console.error(error.message);
    }
}

sendEmail();