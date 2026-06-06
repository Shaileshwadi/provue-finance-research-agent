import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();

const { Client } = pkg;

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function main() {
  await client.connect();

  const dataDir = process.env.DATA_DIR || "./abcSample/sample_a";

  console.log("Loading data from:", dataDir);

  // Transactions
  const transactions = JSON.parse(
    fs.readFileSync(path.join(dataDir, "transactions.json"), "utf8")
  );

  for (const txn of transactions) {
    await client.query(
      `
      INSERT INTO transactions
      (id, date, merchant, category, amount, currency, memo)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      ON CONFLICT (id) DO NOTHING
      `,
      [
        txn.id,
        txn.date,
        txn.merchant,
        txn.category,
        txn.amount,
        txn.currency,
        txn.memo,
      ]
    );
  }

  console.log(`Inserted ${transactions.length} transactions`);

  // Funds
  const funds = JSON.parse(
    fs.readFileSync(path.join(dataDir, "funds.json"), "utf8")
  );

  for (const fund of funds) {
    await client.query(
      `
      INSERT INTO funds
      (fund_id, name, category)
      VALUES ($1,$2,$3)
      ON CONFLICT (fund_id) DO NOTHING
      `,
      [fund.id, fund.name, fund.category]
    );

    for (const nav of fund.nav) {
      await client.query(
        `
        INSERT INTO fund_nav
        (fund_id, nav_date, nav)
        VALUES ($1,$2,$3)
        `,
        [fund.id, nav.date, nav.value]
      );
    }
  }

  console.log(`Inserted ${funds.length} funds`);

  // Holdings
  const holdings = JSON.parse(
    fs.readFileSync(path.join(dataDir, "holdings.json"), "utf8")
  );

  for (const holding of holdings) {
    await client.query(
      `
      INSERT INTO holdings
      (fund_id, fund_name, units, purchase_date, purchase_nav)
      VALUES ($1,$2,$3,$4,$5)
      `,
      [
        holding.fund_id,
        holding.fund_name,
        holding.units,
        holding.purchase_date,
        holding.purchase_nav,
      ]
    );
  }

  console.log(`Inserted ${holdings.length} holdings`);

  await client.end();

  console.log("Done");
}

main().catch(console.error);