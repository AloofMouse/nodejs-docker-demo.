
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello! Node.js application deployed successfully using Docker and AWS EC2.");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        message: "Application is running"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
