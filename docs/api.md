# API-contract — https://drinksapi.nvisby.com/api/v1

| Method | URL | Access | Request body | Response | Errors | US |
|--------|-----|--------|--------------|----------|--------|----|
| POST | /auth/register | – | {username, email, password} | {token, user:{id, username, email, role}} | 400, 409 | 1 |
| POST | /auth/login | – | {username, password} | {token, user:{id, username, email, role}} | 400, 401 | 1, 8 |
| GET | /cocktails | – | – | CocktailDTO[] | | (16) |
| GET | /cocktails/{id} | – | – | CocktailDTO | 404 | 7 |
| POST | /cocktails | ADMIN | {name, description, instructions, cocktailFamilyId, spiritId, liqueurId, mixerId, syrupId, garnishId} | CocktailDTO | 400, 401, 403 | 9 |
| GET | /favorites | USER | – | CocktailDTO[] | 401 | 2 |
| POST | /favorites/{cocktailId} | USER | – | CocktailDTO | 401, 404 | 2 |
| DELETE | /favorites/{cocktailId} | USER | – | - | 401, 404 | 2 |
| GET | /families | – | – | OptionDTO[] {id, name, description} | | 4 |
| GET | /spirits | – | – | OptionDTO[] | | 6 |
| GET | /flavor-tags | – | – | OptionDTO[] | | 5 |
| POST | /quiz | – | {cocktailFamilyId, spiritId\|null, tasteAnswers:{"tagId": 1-5}} | CocktailDTO | 400 | 3, 7 |
| GET | /liqueurs, /mixers, /syrups, /garnishes | ADMIN | – | OptionDTO[] | 401, 403 | 9 |

CocktailDTO: {id, name, description, instructions, cocktailFamily, spirit, liqueur, mixer, syrup, garnish}
