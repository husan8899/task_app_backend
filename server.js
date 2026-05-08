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

app.post('/login', (req, res) => {

    const {email, password} = req.body;

    const sql = `
        SELECT * FROM users
        WHERE email = ? AND password = ?
    `;

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if(err){
                return res.json(err);
            }

            if(result.length > 0){

                res.json({
                    success: true,
                    user: result[0]
                });

            } else {

                res.json({
                    success: false,
                    message: 'User not found'
                });

            }

        }
    );

});

app.listen(3000, () => {
    console.log('Server started');
});