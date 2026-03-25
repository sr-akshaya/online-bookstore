const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

let orders = [];

app.post("/order", (req, res) => {
    const order = req.body;
    orders.push(order);
    console.log(order);

    res.json({ message: "Order placed successfully!" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});