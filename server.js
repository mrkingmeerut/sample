const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.post('/admin/login', (req, res) => {
    console.log(req.body);
    const { username, password } = req.body;
    if (username === 'admin' && password === 'password') {
        res.redirect('/admin/dashboard.html');
    } else {
        res.send('Invalid username or password');
    }
});







app.use(express.static(path.join(__dirname)));

app.get('/api/data', (req, res) => {
    fs.readFile('database.json', 'utf8', (err, data) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error reading database file');
            return;
        }
        res.json(JSON.parse(data));
    });
});

app.post('/api/data', (req, res) => {
    const data = req.body;
    fs.writeFile('database.json', JSON.stringify(data, null, 2), (err) => {
        if (err) {
            console.error(err);
            res.status(500).send('Error writing to database file');
            return;
        }
        res.send('Content updated successfully');
    });
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});