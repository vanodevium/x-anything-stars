import ifThursday from "if-thursday";
import { formatDateTime } from "./format-date.js";
import { parseRepo } from "./parse-repo.js";
import { reposToTable } from "./repos-to-table.js";

const head = `# {lang}
A list of popular GitHub {lang} tools (ranked by stars)\n

| Tool | Stars | Forks | Open Issues | Description | Last Update | License |
| ---- | ----- | ----- | ----------- | ----------- | ----------- | ------- |
`;
const tail = "*Last Update*: ";
const thursday = "*Is today Thursday?*: ";

const buildReadme = async (frameworks, lang, token) => {
	const now = formatDateTime(new Date());
	const all = await Promise.allSettled(
		frameworks.map((framework) => parseRepo(framework, token)),
	);
	const repos = all.map((one) => one.value).filter(Boolean);

	return `${head}${reposToTable(repos)}\n\n${tail}${now}\n\n${thursday}${ifThursday().toString()}`.replaceAll(
		"{lang}",
		lang,
	);
};

export default buildReadme;
