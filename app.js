const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const _ = require('lodash');
const app = express();
const db = new sqlite3.Database(':memory:');

// VULNERABILITY: SQL injection
app.get('/user', (req, res) => {
  const query = "SELECT * FROM users WHERE id = " + req.query.id;
  db.all(query, [], (err, rows) => res.json(rows));
});

// VULNERABILITY: eval on user input
app.get('/calculate', (req, res) => {
  res.send(String(eval(req.query.math)));
});

// Uses vulnerable lodash
app.get('/merge', (req, res) => {
  res.json(_.merge({}, req.query));
});

app.listen(3000);

// VULNERABILITY: command injection
const { exec } = require('child_process');
app.get('/ping', (req, res) => {
  exec("ping " + req.query.host, (err, out) => res.send(out));
});
