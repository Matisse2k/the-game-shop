### Session & Welcome
| Methode | Endpoint                | Beschrijving                            | Controller functie                        | Statuscodes | Response                                   |
| ------- | ----------------------- | --------------------------------------- | ----------------------------------------- | ----------- | ------------------------------------------ |
| GET     | `/api/session`          | Maak een nieuwe sessie aan              | `WelcomeController.getSession`            | 200         | `{ sessionId: string } + cookie "session"` |
| DELETE  | `/api/session`          | Verwijder actieve sessie                | `WelcomeController.deleteSession`         | 204, 400    | Geen / Bad request                         |
| DELETE  | `/api/sessions/expired` | Verwijder verlopen sessies              | `WelcomeController.deleteExpiredSessions` | 204         | Geen                                       |
| GET     | `/api/welcome`          | Haal welkomsttekst op voor gebruiker    | `WelcomeController.getWelcome`            | 200         | `{ message: string }`                      |
| GET     | `/api/secret`           | Geeft sessie en userId terug voor debug | `WelcomeController.getSecret`             | 200         | `{ sessionId, userId }`                    |


### Gebruiker (User)
| Methode | Endpoint            | Beschrijving                              | Controller functie                 | Statuscodes | Response              |
| ------- | ------------------- | ----------------------------------------- | ---------------------------------- | ----------- | --------------------- |
| GET     | `/api/user`         | Haalt gegevens op van ingelogde gebruiker | `UserController.getLoggedInUser`   | 200         | `{ username, email }` |
| DELETE  | `/api/user/session` | Verwijdert de sessie van gebruiker        | `UserController.deleteUserSession` | 204, 400    | Geen of foutmelding   |


### Registratie (Register)
| Methode | Endpoint              | Beschrijving                       | Controller functie                     | Statuscodes | Response                |
| ------- | --------------------- | ---------------------------------- | -------------------------------------- | ----------- | ----------------------- |
| POST    | `/api/register/check` | Controleer of gebruiker al bestaat | `RegisterController.checkExistingUser` | 200         | `{ username?, email? }` |
| POST    | `/api/register`       | Registreer nieuwe gebruiker        | `RegisterController.createUser`        | 200         | `User` (object)         |

### Contactformulier
| Methode | Endpoint       | Beschrijving                   | Controller functie                        | Statuscodes   | Response                              |
| ------- | -------------- | ------------------------------ | ----------------------------------------- | ------------- | ------------------------------------- |
| POST    | `/api/contact` | Nieuw contactformulier opslaan | `ContactFormController.createContactForm` | 201, 400, 500 | `{ success: true, id }` / foutmelding |


### Prijzen importeren
| Methode | Endpoint             | Beschrijving                          | Controller functie                   | Statuscodes | Response           |
| ------- | -------------------- | ------------------------------------- | ------------------------------------ | ----------- | ------------------ |
| POST    | `/api/import/prices` | Prijzen importeren vanuit externe API | `ImportPriceController.importPrices` | 200 / 500   | Geen / foutmelding |

### Wishlist 
| Methode | Endpoint             | Beschrijving                              | Controller functie                          | Statuscodes        | Response                     |
| ------- | -------------------- | ----------------------------------------- | ------------------------------------------- | ------------------ | ---------------------------- |
| GET     | `/api/favorites`     | Alle favoriete games van gebruiker        | `FavoriteGameController.getFavoriteGames`   | 200, 401           | `Game[]` of foutmelding      |
| POST    | `/api/favorites/:id` | Voeg game toe aan favorieten              | `FavoriteGameController.addFavorite`        | 200, 400, 401, 500 | `{ message }` of foutmelding |
| DELETE  | `/api/favorites/:id` | Verwijder game uit favorieten             | `FavoriteGameController.deleteFavorite`     | 200, 400, 500      | `{ message }` of foutmelding |
| POST    | `/api/favorite/:id`  | Alternatieve route om game toe te voegen  | `FavoriteGameController.postGameFavorite`   | 200, 400, 401, 500 | `{ message }` of foutmelding |
| DELETE  | `/api/favorite/:id`  | Alternatieve route om game te verwijderen | `FavoriteGameController.deleteGameFavorite` | 200, 400, 500      | `{ message }` of foutmelding |

### Library
| Methode | Endpoint    | Beschrijving                              | Controller Methode                      | Statuscodes                  | Response                |
| ------- | ----------- | ----------------------------------------- | --------------------------------------- | ---------------------------- | ----------------------- |
| `GET`   | `/game/:id` | Haal één specifieke game op via game ID   | `LibraryController.getGameById`         | `200 OK`, `404 Not Found`    | Eén game (object)       |
| `GET`   | `/usergame` | Haal alle games op die de gebruiker bezit | `LibraryController.getOwnedGamesByUser` | `200 OK`, `401 Unauthorized` | Lijst met games (array) |


