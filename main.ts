// Machine-Written Warning Labels — one brutally funny warning-label sentence
// for humans, in the voice of an AI that has been watching us.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "WARNING: The human operating this device has ignored 47 previous warnings and will blame the machine anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
