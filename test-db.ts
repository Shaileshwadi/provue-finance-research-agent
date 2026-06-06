import { Client } from "pg";

const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "provue_tara",
  password: "Shailesh@123",
  port: 5432,
});

async function test() {
  try {
    await client.connect();
    console.log("✅ Database Connected Successfully");
  } catch (err) {
    console.error("❌ Connection Failed:", err);
  } finally {
    await client.end();
  }
}

test();