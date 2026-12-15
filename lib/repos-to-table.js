import { formatDate } from "./format-date.js";

const warning = "⚠️ No longer maintained ⚠️";

const reposToTable = (repos) =>
	repos
		.sort((a, b) => a.stargazers_count - b.stargazers_count)
		.reverse()
		.map((repo) =>
			[
				"|",
				[
					`[${repo.full_name.toLowerCase()}](${repo.html_url.toLowerCase()})`,
					`${repo.stargazers_count}`,
					`${repo.forks}`,
					`${repo.open_issues}`,
					`${(repo.archived ? `${warning} ` : "") + repo.description}`,
					`${formatDate(repo.lastCommitDate)}`,
					`${repo.license?.name || ""}`,
				].join(" | "),
				"|",
			].join(" "),
		)
		.join(`\n`);

export { reposToTable };
