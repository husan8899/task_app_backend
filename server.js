const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server ishlayapti');
});

app.post('/register', (req, res) => {

    const {name, email, password} = req.body;

    const sql = `
        INSERT INTO users(name,email,password)
        VALUES(?,?,?)
    `;

    db.query(
        sql,
        [name, email, password],
        (err, result) => {

            if(err){
                return res.json(err);
            }

            res.json('User created');
        }
    );

});

app.listen(3000, () => {
    console.log('Server started');
});