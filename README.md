# Laboration 2.2 – Harry Potter API

Ett REST-API för en Harry Potter-boksamling. Med API:t kan användaren lägga till, hämta, uppdatera och ta bort böcker samt hålla reda på vilka du har läst. Webbtjänsten är byggd med **Fastify** och lagrar data i **MySQL**.

# Laboration 2.2 – Harry Potter API

Ett REST-API för en Harry Potter-boksamling. API:t är byggt med Fastify, lagrar böcker i MySQL och returnerar svar i JSON. Du kan lägga till, hämta, uppdatera och ta bort böcker.

## CRUD-endpoints

| CRUD | Metod | URL | Funktion |
|---|---|---|---|
| Create | POST | `http://127.0.0.1:3000/api/books` | Lägger till en bok |
| Read | GET | `http://127.0.0.1:3000/api/books` | Hämtar alla böcker |
| Read | GET | `http://127.0.0.1:3000/api/books/:id` | Hämtar en bok |
| Update | PUT | `http://127.0.0.1:3000/api/books/:id` | Uppdaterar en bok |
| Delete | DELETE | `http://127.0.0.1:3000/api/books/:id` | Tar bort en bok |

Byt ut `:id` mot bokens ID, till exempel `1`. POST och PUT tar emot fälten `title`, `book_number` och `is_read` som JSON.

## Videodemonstration
https://youtu.be/4t1tFks_IE8
