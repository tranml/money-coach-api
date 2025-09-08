import { drizzle } from "drizzle-orm/d1";
import { Hono } from "hono";
import { transactions } from "./db/schema";

export type Env = {
  money_coach_d1: D1Database;
};

const app = new Hono<{ Bindings: Env }>();

app
  .get("/transactions", async (c) => {
    const db = drizzle(c.env.money_coach_d1);
    const txs = await db.select().from(transactions);
    return c.json(txs);
  })
  .post("/transactions", async (c) => {
    const db = drizzle(c.env.money_coach_d1);
    const { userId, amount, type, category, source, note, transactionDate } =
      await c.req.json();
    const tx = await db
      .insert(transactions)
      .values({
        userId,
        amount,
        type,
        category,
        source,
        note,
        transactionDate: new Date(transactionDate * 1000),
      })
      .returning();
    return c.json(tx);
  });

export default app;
