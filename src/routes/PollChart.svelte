<script lang="ts">
	import { onMount } from 'svelte';
	import * as d3 from 'd3';
	import { averageOverDays } from '$lib/average';

	// Sample data - 100 entries with random dates
	const data = (() => {
		const tempData = Array.from({ length: 100 }, (_, i) => {
			// Generate random dates between 2023-01-01 and 2024-12-31
			const startDate = new Date(2023, 0, 1);
			const endDate = new Date(2024, 11, 31);
			const randomTime =
				startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime());
			const randomDate = new Date(randomTime);

			return { date: randomDate, pct: 0 }; // y will be set after sorting
		}).sort((a, b) => a.date.getTime() - b.date.getTime()); // Sort by date first

		// Now set y values with incremental changes
		let currentValue = 35 + (Math.random() - 0.5) * 10; // Start around 35% with some variation

		tempData.forEach((d, i) => {
			if (i === 0) {
				d.pct = Math.round(currentValue * 10) / 10;
			} else {
				// Change by -3 to +3 percentage points from previous value
				const change = (Math.random() - 0.5) * 20;
				currentValue = Math.max(15, Math.min(65, currentValue + change)); // Keep between 15-65%
				d.pct = Math.round(currentValue * 10) / 10;
			}
		});

		return tempData;
	})();

	let container: SVGSVGElement; // reference to <svg> element

	const width = 1000;
	const height = 200;
	const margin = { top: 20, right: 20, bottom: 30, left: 40 };

	// Create SVG

	// Scales
	let x = d3.scaleTime(d3.extent(data, (d) => d.date) as [Date, Date], [
		0,
		width - margin.left - margin.right
	]);

	const y = d3
		.scaleLinear()
		.domain([0, d3.max(data, (d) => d.pct) as number])
		.nice()
		.range([height - margin.bottom, margin.top]);

	const lineGen = d3
		.line<{ date: Date; pct: number }>()
		.x((d) => x(d.date))
		.y((d) => y(d.pct))
		.curve(d3.curveCatmullRom.alpha(0.7));

	let gx: d3.Selection<SVGGElement, any, null, undefined>;

	const averageData = averageOverDays(data, 30); // Example usage of the utility function

	onMount(() => {
		const svg = d3.select(container).attr('viewBox', `0 0 ${width} ${height}`);

		// X Axis
		gx = svg
			.append('g')
			.attr('transform', `translate(${margin.left},${height - margin.bottom})`)
			.call(d3.axisBottom(x).scale(x));

		// Y Axis
		svg.append('g').attr('transform', `translate(${margin.left},0)`).call(d3.axisLeft(y));

		// Line
		svg
			.append('path')
			.datum(data)
			.attr('fill', 'none')
			.attr('stroke', 'steelblue')
			.attr('stroke-width', 2)
			.attr('transform', `translate(${margin.left},0)`)
			.attr('d', lineGen(averageData));

		data.forEach((d, i) => {
			svg
				.append('circle')
				.attr('cx', x(d.date) + margin.left)
				.attr('cy', y(d.pct))
				.attr('r', 2)
				.attr('fill', 'steelblue');
		});
	});
	const click = () => {
		// new scale
		x = d3.scaleTime(d3.extent(data, (d) => d.date) as [Date, Date], [
			0,
			width - margin.left - margin.right
		]);
		gx.transition().duration(750).call(d3.axisBottom(x));
	};
</script>

<svg {height} {width} bind:this={container}></svg>

<button on:click={click}>Click to change scale</button>

<style>
	svg {
		width: 100%;
		height: auto;
		font-family: sans-serif;
	}
</style>
