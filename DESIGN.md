# DESIGN.md

## Architecture

The Finance Research Agent consists of:

1. PostgreSQL database
2. Data ingestion script
3. Express API server
4. Agent layer that converts questions into SQL queries

The ingestion script loads transaction, fund, NAV, and holdings data into PostgreSQL.

The API exposes a POST `/ask` endpoint that accepts natural language questions and returns answers from the database.

---

## Database Schema

### transactions

Stores transaction records.

Fields:

* id
* date
* merchant
* category
* amount
* currency
* memo

### funds

Stores mutual fund information.

Fields:

* fund_id
* name
* category

### fund_nav

Stores NAV history.

Fields:

* id
* fund_id
* nav_date
* nav

### holdings

Stores investment holdings.

Fields:

* id
* fund_id
* fund_name
* units
* purchase_date
* purchase_nav

---

## Agent Logic

The agent maps supported questions to SQL queries.

Examples:

* total spending → SUM(amount)
* top merchant → GROUP BY merchant ORDER BY total DESC
* list funds → SELECT * FROM funds
* holdings → SELECT * FROM holdings

The query result is returned as JSON.

---

## Assumptions

* PostgreSQL is running locally.
* Data has been ingested successfully.
* Questions match supported query patterns.

---

## Limitations

* Limited natural language support.
* Only predefined questions are supported.
* No LLM-based query generation.
