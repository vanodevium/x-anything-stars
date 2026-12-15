import { readFile, writeFile } from "node:fs/promises";
import buildReadme from "./lib/build-readme.js";

const LANG = "x-anything";
const TOKEN = process.env.TOKEN;

await readFile("./repos.lst", "utf8")
	.then((list) => list.split("\n").filter(Boolean))
	.then((frameworks) => buildReadme(frameworks, LANG, TOKEN))
	.then((readme) => writeFile("README.MD", readme));
