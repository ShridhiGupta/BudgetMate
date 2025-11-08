const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.static(__dirname));
app.use(express.json());

let users = [];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/register', (req, res) => {
    const { name } = req.body;
    users.push({ name });
    res.json({ message: "Welcome! Ready to manage your budget." });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
