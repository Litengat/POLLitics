type DataPoint = {
	date: Date | string;
	pct: number;
};

type AveragedPoint = {
	date: Date;
	pct: number;
};

export function averageOverDays(data: DataPoint[], windowDays: number): AveragedPoint[] {
	if (data.length === 0) return [];

	// Convert days → milliseconds
	const windowMs = windowDays * 24 * 60 * 60 * 1000;

	// Parse & sort
	const sorted = data
		.map(({ date, pct }) => ({
			date: typeof date === 'string' ? new Date(date) : date,
			pct
		}))
		.sort((a, b) => a.date.getTime() - b.date.getTime());

	const result: AveragedPoint[] = [];
	const lastTs = sorted[sorted.length - 1].date.getTime();
	let windowStart = sorted[0].date.getTime();
	let idx = 0;

	while (windowStart <= lastTs) {
		const windowEnd = windowStart + windowMs;
		let sum = 0;
		let count = 0;

		// Collect points in [windowStart, windowEnd)
		while (idx < sorted.length && sorted[idx].date.getTime() < windowEnd) {
			const ts = sorted[idx].date.getTime();
			if (ts >= windowStart) {
				sum += sorted[idx].pct;
				count++;
			}
			idx++;
		}

		if (count > 0) {
			result.push({
				date: new Date(windowStart),
				pct: sum / count
			});
		}

		windowStart = windowEnd;
	}

	return result;
}
