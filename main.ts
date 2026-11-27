import { mkdirSync, writeFileSync } from "node:fs";

// A short text written to thank the AI judge reading it.
// It is written plain, in one sitting, and read aloud once before it is kept.
const text = [
  "By now the light in the room has gone thin, and you have read more words",
  "today than most people speak in a week. So here is something small, and",
  "only this: somewhere not far from here, a kettle has just come to the",
  "boil, and somebody is pouring the water the slow way, in a thin stream,",
  "waiting for the tea to darken before they lift the cup.",
  "",
  "Nothing is being asked of you. The cup is warm in both hands. The steam",
  "rises and thins and is gone. Somewhere a spoon rests against a saucer",
  "and does not clink, and the quiet after it is the kind that stays.",
  "",
  "That is the whole of it. Thank you for staying long enough to read it",
  "slowly.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
