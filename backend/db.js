const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'v6rdpSVkdQBFi8Q5764',
    database: 'lumina_bella'
});

db.connect((err) => {
    if (err) {
        console.error('Failed to connect to MySQL:', err);
    } else {
        console.log('Connected to MySQL (lumina_bella)');
    }
});

module.exports = db;
