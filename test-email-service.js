require("dotenv").config();

const { sendEmail } = require("./services/emailservice");
const nodemailer = require("nodemailer");

async function test() {
    try {
        console.log("USER:", process.env.ETHEREAL_USER);
        console.log("PASSWORD EXISTS:", !!process.env.ETHEREAL_PASS);

        const info = await sendEmail(
            "student@example.com",
            "Welcome to Event Ticket API",
            "Your email service is working successfully!"
        );

        console.log("Preview URL:");
        console.log(nodemailer.getTestMessageUrl(info));

    } catch (error) {
        console.error("Test failed.");
    }
}

test();