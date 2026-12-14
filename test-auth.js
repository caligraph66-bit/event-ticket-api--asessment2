const http = require("http");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoxLCJ1c2VybmFtZSI6InRlc3R1c2VyIiwiZW1haWwiOiJ0ZXN0QGV4YW1wbGUuY29tIiwiaWF0IjoxNzk3MjQzMTk3LCJleHAiOjE3OTcyNDY3OTd9.LA3Nx-7ftzcOjnBJvMv6l6-6WhBPeLXxke_0ga42Lt4";

const options = {
    hostname: "localhost",
    port: 3000,
    path: "/api/users/protected/profile",
    method: "GET",
    headers: {
        "Authorization": `Bearer ${token}`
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
    console.log("ERROR:", error.message);
});

request.end();