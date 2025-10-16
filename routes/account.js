const express = require('express');
const fs = require('fs');
const router = express.Router();
const DB_PATH = './data/db.json';

function loadDB() {
  return JSON.parse(fs.readFileSync(DB_PATH));
}
function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

router.post('/account', (req, res) => {
  const { id, owner, balance } = req.body;
  const db = loadDB();
  if (db[id]) return res.status(400).json({ error: 'Cuenta ya existe' });
  db[id] = { owner, balance };
  saveDB(db);
  res.json({ message: 'Cuenta creada' });
});

router.get('/balance/:id', (req, res) => {
  const db = loadDB();
  const account = db[req.params.id];
  if (!account) return res.status(404).json({ error: 'Cuenta no existe' });
  res.json({ balance: account.balance });
});

router.post('/transfer', (req, res) => {
  const { from, to, amount } = req.body;
  const db = loadDB();
  if (!db[from] || !db[to]) return res.status(404).json({ error: 'Cuenta no existe' });
  if (db[from].balance < amount) return res.status(400).json({ error: 'Fondos insuficientes' });

  db[from].balance -= amount;
  db[to].balance += amount;
  saveDB(db);
  res.json({ message: 'Transferencia exitosa' });
});

module.exports = router;
