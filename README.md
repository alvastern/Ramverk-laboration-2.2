# Laboration 2.2 – Harry Potter API

Ett REST-API för en Harry Potter-boksamling. Med API:t kan du lägga till, hämta, uppdatera och ta bort böcker samt hålla reda på vilka du har läst. Webbtjänsten är byggd med **Fastify** och lagrar data i **MySQL**. Svaren returneras i JSON-format.

## Starta projektet lokalt
Du behöver Node.js 22 eller senare och en lokal MySQL-server.

1. Kör `npm ci` i projektmappen för att installera beroendena.
2. Starta MySQL och kör `schema.sql` i MySQL Workbench. Det skapar databasen `harry_potter` och tabellen `books`.
3. Kopiera `.env.example` till `.env`. I PowerShell kan du köra `Copy-Item .env.example .env`.
4. Fyll i dina lokala MySQL-uppgifter i `.env`. Använd `DB_HOST=127.0.0.1`, `DB_PORT=3306` och `DB_NAME=harry_potter` om du använder standardinställningarna för projektet. Ange ditt MySQL-användarnamn och lösenord i `DB_USER` och `DB_PASSWORD`.
5. Kör `npm start` och öppna `http://127.0.0.1:3000/api/books`. Om tabellen är tom får du svaret `[]`.

## API-endpoints
Bas-URL är `http://127.0.0.1:3000`.

| Metod | Endpoint | Funktion | Status vid lyckat anrop |
|---|---|---|---|
| `POST` | `/api/books` | Skapar en bok | `201 Created` |
| `GET` | `/api/books` | Hämtar alla böcker | `200 OK` |
| `GET` | `/api/books/:id` | Hämtar en bok med angivet ID | `200 OK` |
| `PUT` | `/api/books/:id` | Uppdaterar en bok med angivet ID | `200 OK` |
| `DELETE` | `/api/books/:id` | Tar bort en bok och returnerar ett JSON-meddelande | `200 OK` |

Byt ut `:id` mot bokens ID i databasen. Om POST-svaret innehåller `"id": 2` är adressen `http://127.0.0.1:3000/api/books/2`. Fältet `book_number` anger bokens nummer i serien.


## Videodemonstration

[Länk till videodemonstrationen](KLISTRA_IN_VIDEOLÄNK_HÄR)
