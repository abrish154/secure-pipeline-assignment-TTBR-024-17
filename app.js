const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const _ = require('lodash');
const app = express();
const db = new sqlite3.Database(':memory:');

// FIXED: parameterized query
app.get('/user', (req, res) => {
  db.all("SELECT * FROM users WHERE id = ?", [req.query.id], (err, rows) => res.json(rows));
});

// FIXED: no user input merged into objects
app.get('/merge', (req, res) => {
  res.json(_.merge({}, { status: 'ok' }));
});

app.listen(3000);
