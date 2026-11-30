const db = require('../db');

// Funktion som konventerar en rad från databasen till en bokobjekt
function toBook(row) {

  // MySQL returnerar BOOLEAN som 0 eller 1.
  return { ...row, is_read: Boolean(row.is_read) };
}

// Asynkron funktion som hämtar alla böcker sorterade efter boknummer och därefter ID.
async function findAll() {
  const [rows] = await db.execute(
    'SELECT id, title, book_number, is_read FROM books ORDER BY book_number, id',
  );

  return rows.map(toBook);
}

// Asynkron funktion som hämtar en bok med det angivna ID:t - null om det saknas
async function findById(id) {
  const [rows] = await db.execute(
    'SELECT id, title, book_number, is_read FROM books WHERE id = ?',
    [id],
  );

  return rows.length ? toBook(rows[0]) : null;
}

// Asynkron funktion som sparar en ny bok och returnerar den
async function insert(book) {
  const title = book.title.trim();

  // Frågetecknen är platshållare - värdena skickas separat
  const [result] = await db.execute(
    'INSERT INTO books (title, book_number, is_read) VALUES (?, ?, ?)',
    [title, book.book_number, book.is_read],
  );

  return {
    id: result.insertId, title, book_number: book.book_number, is_read: book.is_read,
  };
}

// Asynkron funktion som uppdaterar boken returnerar den - null om det saknas
async function update(id, book) {
  await db.execute(
    'UPDATE books SET title = ?, book_number = ?, is_read = ? WHERE id = ?',
    [book.title.trim(), book.book_number, book.is_read, id],
  );

  // En PUT med identiska värden ska också returnera boken.
  return findById(id);
}

// Asynkron funktion som tar bort boken och returnerar true om en bok raderades
async function remove(id) {
  const [result] = await db.execute('DELETE FROM books WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

// Exporterar databasfunktionerna så att controllern kan använda dem
module.exports = { findAll, findById, insert, update, remove };