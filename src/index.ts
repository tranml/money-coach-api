import { drizzle } from "drizzle-orm/d1";
import { Hono } from "hono";
import { transactions } from "./db/schema";

export type Env = {
  money_coach_d1: D1Database;
};

const app = new Hono<{ Bindings: Env }>();

app.get("/transactions", async (c) => {
  const db = drizzle(c.env.money_coach_d1);
  const txs = await db.select().from(transactions);
  return c.json(txs);
});

export default app;
