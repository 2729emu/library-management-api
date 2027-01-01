# Library Management API

A RESTful API for managing library books and members, built with **Node.js, Express.js, MongoDB, and Mongoose**.

## Features

- Book management: Create, Read, Update, and Delete.
- Member management: Create, Read, Update, and Delete.
- Input validation and duplicate prevention.
- Error handling for invalid requests and missing records.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

## Installation

```bash
git clone https://github.com/2729emu/library-management-api.git
cd library-management-api
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/books` | Add a book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get one book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
| POST | `/api/members` | Add a member |
| GET | `/api/members` | Get all members |
| GET | `/api/members/:id` | Get one member |
| PUT | `/api/members/:id` | Update a member |
| DELETE | `/api/members/:id` | Delete a member |

## Book API Testing (Postman)

### 1. Create Book
<img width="950" height="1061" alt="Screenshot from 2027-01-01 12-41-04" src="https://github.com/user-attachments/assets/4359bbe2-66e0-45f0-a5e1-1992770df87c" />


### 2. Get All Books
<img width="950" height="1061" alt="Screenshot from 2027-01-01 12-33-54" src="https://github.com/user-attachments/assets/4f8e67d2-6543-4791-9ee9-aaa1cf0abd18" />


### 3. Get Single Book
<img width="950" height="1061" alt="get by id" src="https://github.com/user-attachments/assets/2ba61ba9-b031-4915-bb2b-8374c2fdbf67" />


### 4. Update Book
<img width="950" height="1061" alt="Screenshot from 2027-01-01 12-38-18" src="https://github.com/user-attachments/assets/1bd5ff50-527b-4435-9c26-04416842d3ba" />


### 5. Delete Book
<img width="950" height="1061" alt="Screenshot from 2027-01-01 12-39-17" src="https://github.com/user-attachments/assets/ba200470-c6cf-40c3-aa25-11f68c27fd8d" />
