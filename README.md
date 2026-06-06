# Provue Finance Research Agent

## Overview

This project is a Finance Research Agent built using Node.js, TypeScript, PostgreSQL, and Express.

The agent loads financial datasets into PostgreSQL and answers finance-related questions through a REST API.

---

## Tech Stack

* Node.js
* TypeScript
* PostgreSQL
* Express.js

---

## Database Setup

1. Install PostgreSQL.
2. Create a database:

```sql
CREATE DATABASE provue_tara;
```

3. Create tables:

* transactions
* funds
* fund_nav
* holdings

---

## Data Ingestion

Run:

```bash
npx tsx scripts/ingest.ts
```

Expected output:

```text
Inserted 1500 transactions
Inserted 8 funds
Inserted 8 holdings
```

---

## Running the API

Start the server:

```bash
npx tsx src/server.ts
```

Server:

```text
http://localhost:3000
```

---

## API Endpoint

### POST /ask

Request:

```json
{
  "question": "total spending"
}
```

Response:

```json
{
  "answer": [
    {
      "total": "4436095.67"
    }
  ]
}
```

---

## Supported Queries

* total spending
* top merchant
* list funds
* holdings

---

## Author

Shailesh Wadi
