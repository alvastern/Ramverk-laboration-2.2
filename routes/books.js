/* Här finns de fem anropen för att hämta, skapa, uppdatera och ta bort böcker. 
Fastify validerar också vilka fält som måste skickas med POST och PUT.*/

const books = require('../controllers/books');

// Bokschemat skickas i request body med POST och PUT
const bookBody = {
  type: 'object',
  required: ['title', 'book_number', 'is_read'],
  properties: {
    title: { type: 'string', maxLength: 150, pattern: '\\S' },
    book_number: { type: 'integer', minimum: 1, maximum: 7 },
    is_read: { type: 'boolean' },
  },
};

// Bokparametern skickas i request params med GET, PUT och DELETE
const bookParams = {
  type: 'object',
  required: ['id'],
  properties: {
    id: { type: 'string', pattern: '^[1-9][0-9]{0,9}$' },
  },
};

// Asynkron funktion som registrerar alla routes för böckerna
async function bookRoutes(fastify) {

  // Fastify route för att lista alla böcker, hämta, skapa, uppdatera och ta bort en bok
  fastify.get('/', books.list);
  fastify.get('/:id', { schema: { params: bookParams } }, books.get);
  fastify.post('/', { schema: { body: bookBody } }, books.create);
  fastify.put( '/:id', { schema: { params: bookParams, body: bookBody } }, books.update,
  );

  fastify.delete('/:id', { schema: { params: bookParams } }, books.remove);
}

module.exports = bookRoutes;