require("dotenv").config();

console.log("ETHEREAL_USER:", process.env.ETHEREAL_USER);
console.log("ETHEREAL_PASS exists:", !!process.env.ETHEREAL_PASS);

const transporter = require("./config/emailConfig");

async function testEmail() {
    try {
        await transporter.verify();

        console.log("Email configuration is working!");
    } catch (error) {
        console.error("Email configuration failed:");
        console.error(error.message);
    }
}

testEmail();