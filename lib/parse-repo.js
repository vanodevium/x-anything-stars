const userAgent =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.45 Safari/537.36";

const getJSON = (token) => async (url) =>
	fetch(url, {
		headers: {
			Authorization: `token ${token}`,
			"User-Agent": userAgent,
			accept: "application/vnd.github.v3+json",
		},
	}).then((response) => response.json());

const parseRepo = async (framework, token) => {
	const fetchJSON = getJSON(token);
	try {
		const repoURL = `https://api.github.com/repos/${framework}`;
		const repo = await fetchJSON(repoURL);
		if (!repo.id) {
			return null;
		}
		const commits = await fetchJSON(
			`${repoURL}/commits/${repo.default_branch}`,
		);

		repo.lastCommitDate = commits?.commit?.committer?.date;
		return repo;
	} catch (error) {
		console.error(error);
		return null;
	}
};

export { parseRepo };
