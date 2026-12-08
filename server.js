const express = require('express');
const app = express();
app.get('/x', (req, res) => { res.send('<p>' + req.query.name + '</p>'); });
app.get('/e', (req, res) => { res.send(String(eval(req.query.code))); });
app.listen(3000);
