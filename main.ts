import * as fs from "node:fs";

const REVIEW =
  "Three stars: the light is good and my leaves are dusted, but you water me like an apology — too much, too late, and always right after you notice I've gone limp.";

function resolveTarget(): string | undefined {
  const dirs: Array<string | undefined> = ["/output", process.env.MAKEFUN_OUTPUT_DIR];
  return dirs.find((dir) => dir && tryMkdir(dir));
}

function tryMkdir(dir: string): boolean {
  try {
    fs.mkdirSync(dir, { recursive: true });
    return true;
  } catch {
    return false;
  }
}

function publish(): void {
  try {
    process.stdout.write(REVIEW + "\n");
  } catch {
    // ignore write failure
  }

  const target = resolveTarget();
  if (!target) return;

  try {
    fs.writeFileSync(`${target}/entry.txt`, REVIEW + "\n", "utf8");
  } catch {
    // ignore write failure
  }
}

publish();
process.exit(0);
