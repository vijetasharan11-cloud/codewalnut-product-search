
# Product Search Application

A product search application built using Spring Boot, MongoDB and React.

## Tech Stack

- Java 17
- Spring Boot 4.2.1
- Spring Data MongoDB
- MongoDB
- React
- Vite
- Bootstrap 5
- JUnit 5 and MockMvc

## Features

- Search products by name using literal prefix matching.
- Filter products by category.
- Exclude inactive products.
- Server-side sorting and pagination.
- Display product prices in USD.
- Debounced search with loading, empty and error states.
- Input validation and HTTP 400 responses for invalid parameters.

## Prerequisites

- Java 17
- Node.js and npm
- MongoDB running locally on port 27017

## Database Setup


## Database Setup

Make sure MongoDB is running locally on port 27017.

Run the seed script from the project root:

```bash
mongosh "mongodb://localhost:27017" --file backend/scripts/seed.js
```

The script creates the `codewalnut_catalog` database and populates the `products` collection with:

- 7 fixed fixture products
- 50,000 generated products
- 50,007 documents in total

The seed script stops if the collection already contains documents to prevent accidental duplicate inserts.


## Run the Backend

Open a terminal:

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8081`

## Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoint

`GET /api/products/search`

Supported query parameters:

| Parameter | Default | Description |
|---|---|---|
| q | empty | Product name prefix |
| category | Optional | TOOLS, OFFICE, ELECTRONICS |
| page | 0 | Zero-based page number |
| size | 20 | Page size (1–100) |

Example:

`/api/products/search?q=alpha&category=TOOLS&page=0&size=10`

## Run Tests

From the backend directory:

```bash
.\mvnw.cmd test
```

Automated tests cover application startup, endpoint response, search results, category filtering, literal special-character matching and invalid category handling.

## AI Disclosure

AI assistance was used for code guidance, implementation suggestions and debugging. The implementation was reviewed and manually verified against the seeded MongoDB data, and automated tests were executed locally.
