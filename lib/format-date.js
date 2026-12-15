const dateFormatter = new Intl.DateTimeFormat("en-US", {
	month: "long",
	day: "2-digit",
	year: "numeric",
	timeZone: "UTC",
});

const formatDate = (date) => dateFormatter.format(new Date(date));

const formatDateTime = (date) => {
	const iso = new Date(date).toISOString();
	return `UTC ${iso.slice(11, 16)}, ${formatDate(date)}`;
};

export { formatDate, formatDateTime };
