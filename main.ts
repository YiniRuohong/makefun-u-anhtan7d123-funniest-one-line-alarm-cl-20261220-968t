import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { ENTRY } from "./sentence.ts";

export const MIN_LENGTH = 1;
export const MAX_LENGTH = 199;

export function validateEntry(text: string): void {
  const length = text.length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${length}`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
}

export function writeEntry(text: string, outputPath: string): number {
  validateEntry(text);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${text}\n`, "utf8");
  return text.length;
}

function run(): void {
  assert(
    ENTRY.length >= MIN_LENGTH && ENTRY.length <= MAX_LENGTH,
    `entry length must be ${MIN_LENGTH}-${MAX_LENGTH}, got ${ENTRY.length}`,
  );
  assert(
    ENTRY === ENTRY.trim(),
    "entry must not have leading or trailing whitespace",
  );
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const length = writeEntry(ENTRY, outputPath);
  console.log(`wrote ${outputPath} (${length} characters)`);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  pathToFileURL(process.argv[1]).href === import.meta.url;

if (invokedDirectly) {
  run();
}
