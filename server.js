const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('Hello, World!!');
});

app.get('/about', (req, res) => {
    res.send('About Us Page');
});

const notes = [];

app.post('/notes', (req, res) => {
    notes.push(req.body);
    console.log('notes', notes);
    res.send('POST request to /notes & noted created successfully');
});

app.get('/notes', (req, res) => {
    res.send(notes);
});

app.delete('/notes/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (id >= 0 && id < notes.length) {
        notes.splice(id, 1);
        res.send(`Note with id ${id} deleted successfully`);
    } else {
        res.status(404).send('Note not found');
    }
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});

//username hardik777sharma_db_user
//password Z2Qtk64wVw1qo2eR
//mongodb+srv://hardik777sharma_db_user:Z2Qtk64wVw1qo2eR@cluster0.q7f6p6j.mongodb.net/