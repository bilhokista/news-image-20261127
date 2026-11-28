import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const frontPage = new URL("./entry.png", import.meta.url);
const outputImage = resolve(outputDirectory, "entry.png");

mkdirSync(outputDirectory, { recursive: true });
copyFileSync(frontPage, outputImage);
