const express = require("express");

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

let requestCount = 0;

app.get("/", (req, res) => {
    requestCount++;

    res.json({
        application: "DevSecOps Node.js App",
        status: "running",
        version: "1.0.0",
        environment: process.env.NODE_ENV || "development",
        requests: requestCount
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy"
    });
});

app.get("/api/users", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Ahmed"
        },
        {
            id: 2,
            name: "DevOps User"
        }
    ]);
});

app.get("/api/error", (req, res) => {
    res.status(500).json({
        error: "Simulated internal server error"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});
