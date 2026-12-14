const http = require("http");

const data = JSON.stringify({
    username: "testuser",
    email: "test@example.com",
    password: "password123"
});

const options = {
    hostname: "localhost",
    port: 3000,
    path: "/api/users/register",
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(data)
    }
};

const request = http.request(options, (response) => {
    let body = "";

    response.on("data", (chunk) => {
        body += chunk;
    });

    response.on("end", () => {
        console.log("Status:", response.statusCode);
        console.log("Response:", body);
    });
});

request.on("error", (error) => {
    console.log("ERROR CODE:", error.code);
    console.log("ERROR MESSAGE:", error.message);
});

request.write(data);
request.end();