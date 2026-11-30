const books = require('../models/books');

// Asynkrona funktioner som hanterar alla requests för böckerna
async function list() {
  return books.findAll();
}

// Hämtar en bok med ett specifikt ID
async function get(request, reply) {
  const book = await books.findById(Number(request.params.id));

  // Felhantering om inte boken hittas
  if (!book) {
    return reply.code(404).send({ error: 'Boken hittades inte.' });
  }

  return book;
}

// CURD - skapar en ny bok i databasen
async function create(request, reply) {
  const book = await books.insert(request.body);
  return reply.code(201).send(book);
}

// CURD - uppdaterar en bok med ett specifikt ID
async function update(request, reply) {
  const book = await books.update(Number(request.params.id), request.body);

  // Felhantering för om inte boken hittas i databasen
  if (!book) {
    return reply.code(404).send({ error: 'Boken hittades inte.' });
  }

  return book;
}

// CURD - tar bort en bok med ett specifikt ID
async function remove(request, reply) {
  const deleted = await books.remove(Number(request.params.id));

  // Felhantering om inte boken hittas i databasen
  if (!deleted) {
    return reply.code(404).send({ error: 'Boken hittades inte.' });
  }

  return { message: 'Boken togs bort.' };
}

// Exporterar alla funktioner som används i routes/book.js
module.exports = { list, get, create, update, remove };