const nodemailer = require("nodemailer");

async function createAccount() {
    try {
        const account = await nodemailer.createTestAccount();

        console.log("Ethereal account created!");
        console.log("USER:", account.user);
        console.log("PASS:", account.pass);
        console.log("HOST:", account.smtp.host);
        console.log("PORT:", account.smtp.port);
    } catch (error) {
        console.error("Could not create Ethereal account:");
        console.error(error.message);
    }
}

createAccount();