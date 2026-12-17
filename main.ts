import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "'Always say yes,' my cousin said. I joined his MLM. My garage is a warehouse of expired protein shakes he still calls inventory.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
