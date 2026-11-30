const fastify = require('fastify')({
  logger: true, ajv: {
    customOptions: {
      coerceTypes: false,
    },
  },
});

const db = require('./db');
const bookRoutes = require('./routes/books');

// Registrerar routen för böcker
fastify.register(bookRoutes, { prefix: '/api/books' });

// Om något går fel hanteras felet här och ett svar skickas tillbaka
fastify.setErrorHandler((error, request, reply) => {
  if (error.statusCode >= 400 && error.statusCode < 500) {
    return reply.code(error.statusCode).send({ error: error.message });
  }

  request.log.error(error);
  return reply.code(500).send({ error: 'Ett internt serverfel uppstod.' });
});

// Startar servern och ansluter till databasen
async function start() {

  // Try/await som kontrollerar om databasen är tillgänglig
  try {
    await db.query('SELECT 1');

    await fastify.listen({
      port: Number(process.env.PORT || 3000),
      host: '127.0.0.1',
    });
  } catch (error) {
    fastify.log.error(error);
    await db.end();
    process.exitCode = 1;
  }
}

start();