const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [];
let messages = [];

app.get("/", (req, res) => {
    res.send("Chat Server is Running...");
});


app.post("/login", (req, res) => {

    const { username } = req.body;

    if (!username) {
        return res.status(400).json({
            success: false,
            message: "Username Required"
        });
    }

    if (!users.includes(username)) {
        users.push(username);
    }

    res.json({
        success: true,
        username
    });

});


app.post("/sendMessage", (req, res) => {

    const { sender, text } = req.body;

    const message = {
        sender,
        text,
       time: new Date().toLocaleTimeString([],{
    hour:'2-digit',
    minute:'2-digit'
})
    };

    messages.push(message);

    res.json({
        success: true,
        message: "Message Sent"
    });

});


app.get("/messages", (req, res) => {

    res.json(messages);

});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});