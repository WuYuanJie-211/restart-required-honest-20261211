import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Restart required at 3:47 PM for a 4MB telemetry patch; tap Remind me later and I will quietly reboot anyway at 3:49, taking your 40 unsaved tabs with me.";

if (line.length < 1 || line.length > 199) {
  throw new Error(`entry length ${line.length} outside gate 1-199`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);
