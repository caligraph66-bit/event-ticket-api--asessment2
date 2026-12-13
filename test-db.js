const pool = require("./config/database");

console.log("Test started...");

pool.query("SELECT NOW()", (error, result) => {
    if (error) {
        console.error("Database connection failed:");
        console.error(error);
    } else {
        console.log("Database connected successfully!");
        console.log(result.rows);
    }

    pool.end();
});