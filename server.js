const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

let messages = [];
console.log("Server file loaded");
// API 1
app.get("/", (req, res) => {
    res.send("Talksy API Running");
});

// API 2
app.get("/messages", (req, res) => {
    res.json(messages);
});

// API 3
app.post("/send", (req, res) => {

    const { user, text } = req.body;

    const message = { user, text };

    messages.push(message);

    res.json({ status: "Message Sent" });
});

// API 4
app.delete("/clear", (req, res) => {
    console.log("CLEAR ROUTE HIT");
    messages = [];
    res.json({ status: "Messages cleared" });
});

// API 5
app.get("/users", (req, res) => {

    const users = [...new Set(messages.map(m => m.user))];

    res.json(users);

});

app.listen(5050, () => {
    console.log("Server running on port 5050");
});