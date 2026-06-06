import { Client } from "pg";

const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "provue_tara", // change if your DB name is different
  password: "Shailesh@123",
  port: 5432,
});

let connected = false;

async function connectDB() {
  if (!connected) {
    await client.connect();
    connected = true;
    console.log("✅ Database Connected");
  }
}

export async function agent(question: string) {
  await connectDB();

  question = question.toLowerCase();

  let query = "";

  // Total spending
  if (
    question.includes("total spending") ||
    question.includes("total expense") ||
    question.includes("total")
  ) {
    query = `
      SELECT SUM(amount) AS total
      FROM transactions
    `;
  }

  // Top merchant
  else if (question.includes("top merchant")) {
    query = `
      SELECT merchant, SUM(amount) AS total
      FROM transactions
      GROUP BY merchant
      ORDER BY total DESC
      LIMIT 1
    `;
  }

  // List funds
  else if (
    question.includes("funds") ||
    question.includes("list funds")
  ) {
    query = `
      SELECT *
      FROM funds
    `;
  }

  // Holdings
  else if (
    question.includes("holdings") ||
    question.includes("my holdings")
  ) {
    query = `
      SELECT *
      FROM holdings
    `;
  }

  // Unknown query
  else {
    return {
      message: "Query not supported",
      supportedQueries: [
        "total spending",
        "top merchant",
        "list funds",
        "holdings"
      ]
    };
  }

  const result = await client.query(query);

  return result.rows;
}