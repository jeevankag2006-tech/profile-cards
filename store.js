// SQLite database using Node.js 22's built-in SQLite module.
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');
function createStore(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`CREATE TABLE IF NOT EXISTS profiles (
    sequence INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    payload TEXT NOT NULL
  )`);
  const select = db.prepare('SELECT payload FROM profiles ORDER BY sequence DESC');
  const insert = db.prepare('INSERT INTO profiles (slug, payload) VALUES (?, ?)');
  return {
    all: () => select.all().map(row => JSON.parse(row.payload)),
    insert: profile => insert.run(profile.slug, JSON.stringify(profile))
  };
}
module.exports = { createStore };
