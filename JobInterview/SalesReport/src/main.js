import fs from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

async function executeTask(delayMs, sale, signal) {
  if (signal?.aborted) return;

  console.log(`Task ${sale.id} started...`);

  try {
    await delay(delayMs, undefined, { signal });
    console.log(`Task ${sale.id} finished`);
    return sale.amount;
  } catch (error) {
    if (error.name === "AbortError") {
      console.log(`Task ${sale.id} was aborted and cleaned up!`);
    } else {
      throw error;
    }
  }
}

const file = await fs.readFile("sales.json", { encoding: "utf-8" });
const data = JSON.parse(file);

const abortController = new AbortController();
const { signal } = abortController;

const promises = data.sales.map((sale) =>
  executeTask(sale.amount, sale, signal),
);

Promise.race(promises)
  .then((result) => console.log("result", result))
  .catch((error) => console.error(error.message))
  .finally(() => abortController.abort());
