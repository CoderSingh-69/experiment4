const express = require('express');
const app = express();

app.use(express.json());

let cards = [];
let idCounter = 1
app.post('/cards', (req, res) => {
    const { suit, value } = req.body;

    if (!suit || !value) {
        return res.status(400).json({ message: "Suit and value required" });
    }

    const newCard = {
        id: idCounter++,
        suit,
        value
    };

    cards.push(newCard);
    res.status(201).json(newCard);
});
app.get('/cards', (req, res) => {
    res.json(cards);
});

app.get('/cards/:id', (req, res) => {
    const card = cards.find(c => c.id === parseInt(req.params.id));

    if (!card) {
        return res.status(404).json({ message: "Card not found" });
    }

    res.json(card);
});

app.put('/cards/:id', (req, res) => {
    const card = cards.find(c => c.id === parseInt(req.params.id));

    if (!card) {
        return res.status(404).json({ message: "Card not found" });
    }

    const { suit, value } = req.body;

    if (suit) card.suit = suit;
    if (value) card.value = value;

    res.json(card);
});

app.delete('/cards/:id', (req, res) => {
    const index = cards.findIndex(c => c.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Card not found" });
    }

    cards.splice(index, 1);
    res.json({ message: "Card deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});