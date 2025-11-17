# NTV-Skilaverkefni-1 - Test Results

## 📊 Summary

| Category               | Score      | Details                                   |
| ---------------------- | ---------- | ----------------------------------------- |
| **Total Tests**        | 56         | 45 passed ✅, 11 failed ❌, 4 warnings ⚠️ |
| **Pass Rate (70%)**    | 54/70      | 43 / 56 × 70 = 53.75 points               |
| **Code Quality (30%)** | 26/30      | -2 Errorhandler middleware not used       |
|                        |            | -2 Code change needed to run server       |
| **Total Points**       | **80/100** |                                           |

### Key Issues Found:

**Issues (❌):**

- Ids not validated as UUID
- Could not run server without code fix
- No author articles found response not as expected

**Warnings (⚠️):**

- Status missing from error response
- Validation response format incorrect

---

## Authors (Happy Path)

### Create Author

**Request:** `POST http://localhost:3000/api/authors`  
**Response:** `201 Created, 397B, 23ms`

- ✅ Status code is 201
- ✅ Returns id, name, email and bio of the created author
- ✅ Author is created
- ✅ Response object matches expected object

### Get Author

**Request:** `GET http://localhost:3000/api/authors/8893f318-191e-473c-a4c7-180edfd2ca25`  
**Response:** `200 OK, 433B, 5ms`

- ✅ Response is an Object
- ✅ Returns id, name, email and bio of a given authorId
- ✅ Status code is 200
- ✅ Response object matches expected object

### Get Author Articles (No Articles)

**Request:** `GET http://localhost:3000/api/authors/8893f318-191e-473c-a4c7-180edfd2ca25/articles`  
**Response:** `200 OK, 296B, 4ms`

- ❌ Status code is 200
- ❌ Returns empty array
- ❌ Response object matches expected object

### Get Authors

**Request:** `GET http://localhost:3000/api/authors`  
**Response:** `200 OK, 18.85kB, 2ms`

- ✅ Status code is 200
- ✅ Returns an array of Authors
- ✅ Response length matches data length
- ✅ Response object matches expected object

### Delete Author

**Request:** `DELETE http://localhost:3000/api/authors/8893f318-191e-473c-a4c7-180edfd2ca25`  
**Response:** `200 OK, 300B, 6ms`

- ✅ Status code is 200
- ⚠️ Returns success and message
- ✅ Author is deleted
- ❌ Response object matches expected object

---

## Articles (Happy Path)

### Create Article

**Request:** `POST http://localhost:3000/api/articles`  
**Response:** `201 Created, 15.07kB, 5ms`

- ✅ Status code 201
- ✅ Returns id, title, content and authorId of the created article
- ✅ Article is created
- ✅ Response object matches expected object

### Get Articles

**Request:** `GET http://localhost:3000/api/articles`  
**Response:** `200 OK, 15.1kB, 2ms`

- ✅ Status 200
- ✅ Returns array of articles
- ✅ Response object matches expected object

### Get Article

**Request:** `GET http://localhost:3000/api/articles/ecc85f2a-5ba0-499c-8d9e-481f91fa14b4`  
**Response:** `200 OK, 546B, 2ms`

- ✅ Status code is 200
- ✅ Returns id, title, content and authorId for given articleId
- ✅ Response object matches expected object

### Get Articles by Author

**Request:** `GET http://localhost:3000/api/authors/ecc85f2a-5ba0-499c-8d9e-481f91fa14b4/articles`  
**Response:** `404 Not Found, 349B, 4ms`

- ✅ Status code is 200
- ✅ Returns array of articles
- ✅ Response object matches expected object

### Delete Article

**Request:** `DELETE http://localhost:3000/api/articles/ecc85f2a-5ba0-499c-8d9e-481f91fa14b4`  
**Response:** `404 Not Found, 301B, 5ms`

- ✅ Status code is 200
- ❌ Returns success message
- ✅ Article is deleted
- ❌ Response object matches expected object

---

## Error Handling

- ✅ Status code is 404
- ⚠️ Error response has status and message
- ✅ Get Author (Not Found)
- ✅ Get Author Articles (Author Not Found)
- ✅ Delete Author (Not Found)
- ✅ Get Article (Not Found)
- ✅ Delete Article (Id Not Found)

---

## Validation

- ✅ Status code is 400
- ⚠️ Response has success, message and details array

## Authors (Validation)

### Get Author (Invalid UUID)

**Request:** `GET http://localhost:3000/api/authors/b973db3c`  
**Response:** `400 Bad Request, 349B, 2ms`

- ❌ Id field is validated as UUID

### Get Author Articles (Invalid UUID)

**Request:** `GET http://localhost:3000/api/authors/b973db3c/article`

- ❌ Id field is validated as UUID

### Create Author (Invalid Body)

**Request:** `POST http://localhost:3000/api/authors`  
**Response:** `400 Bad Request, 416B, 2ms`

- ✅ Name field is validated as "string" and set as required field
- ✅ Email field is validated as "email" and set as required field
- ✅ Bio field is validated as "string" and set as optional field

### Delete Author (Invalid UUID)

**Request:** `DELETE http://localhost:3000/api/authors/23489-352`  
**Response:** `400 Bad Request, 349B, 2ms`

- ❌ Id field is validated as UUID

---

## Articles (Validation)

### Get Article (Invalid UUID)

**Request:** `GET http://localhost:3000/api/articles/de39043a-c895-4e0c-b1b6-0921a24b48d6`  
**Response:** `200 OK, 489B, 2ms`

- ❌ Id field is validated as UUID

### Create Article (Invalid Body)

**Request:** `POST http://localhost:3000/api/articles`  
**Response:** `400 Bad Request, 424B, 2ms`

- ✅ Title field is validated as "string" and set as required field
- ✅ Content field is validated as "email" and set as required field
- ⚠️ AuthorId field is validated as "string" and set as required field

### Delete Article (Invalid UUID)

**Request:** `DELETE http://localhost:3000/api/articles/f12191fd-ea25-`  
**Response:** `400 Bad Request, 349B, 2ms`

- ❌ Invalid UUID error is correctly returned
