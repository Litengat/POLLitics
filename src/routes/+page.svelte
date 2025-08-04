<script lang="ts">
	import PollChart from './PollChart.svelte';

	const polls = [
		{
			date: '2020-01-10',
			institute: 'YouGov',
			results: { Greens: 16.8, Liberals: 11.2, Conservatives: 31.4, Social: 23.1 }
		},
		{
			date: '2020-02-10',
			institute: 'Ipsos',
			results: { Greens: 17.0, Liberals: 11.0, Conservatives: 31.0, Social: 23.4 }
		},
		{
			date: '2020-03-10',
			institute: 'Kantar',
			results: { Greens: 16.6, Liberals: 11.4, Conservatives: 31.6, Social: 23.0 }
		},
		{
			date: '2020-04-10',
			institute: 'YouGov',
			results: { Greens: 16.9, Liberals: 11.1, Conservatives: 31.1, Social: 23.3 }
		},
		{
			date: '2020-05-10',
			institute: 'Ipsos',
			results: { Greens: 17.2, Liberals: 10.9, Conservatives: 30.9, Social: 23.6 }
		},
		{
			date: '2020-06-10',
			institute: 'Kantar',
			results: { Greens: 17.0, Liberals: 11.3, Conservatives: 31.2, Social: 23.1 }
		},
		{
			date: '2020-07-10',
			institute: 'YouGov',
			results: { Greens: 17.3, Liberals: 11.1, Conservatives: 30.8, Social: 23.5 }
		},
		{
			date: '2020-08-10',
			institute: 'Ipsos',
			results: { Greens: 17.6, Liberals: 10.8, Conservatives: 30.6, Social: 23.7 }
		},
		{
			date: '2020-09-10',
			institute: 'Kantar',
			results: { Greens: 17.4, Liberals: 11.0, Conservatives: 30.9, Social: 23.2 }
		},
		{
			date: '2020-10-10',
			institute: 'YouGov',
			results: { Greens: 17.8, Liberals: 10.7, Conservatives: 30.5, Social: 23.6 }
		},
		{
			date: '2020-11-10',
			institute: 'Ipsos',
			results: { Greens: 18.0, Liberals: 10.6, Conservatives: 30.2, Social: 23.8 }
		},
		{
			date: '2020-12-10',
			institute: 'Kantar',
			results: { Greens: 17.7, Liberals: 10.9, Conservatives: 30.7, Social: 23.3 }
		},

		{
			date: '2021-01-10',
			institute: 'YouGov',
			results: { Greens: 18.2, Liberals: 10.8, Conservatives: 30.1, Social: 23.6 }
		},
		{
			date: '2021-02-10',
			institute: 'Ipsos',
			results: { Greens: 18.4, Liberals: 10.7, Conservatives: 29.9, Social: 23.8 }
		},
		{
			date: '2021-03-10',
			institute: 'Kantar',
			results: { Greens: 18.1, Liberals: 11.0, Conservatives: 30.3, Social: 23.4 }
		},
		{
			date: '2021-04-10',
			institute: 'YouGov',
			results: { Greens: 18.7, Liberals: 10.6, Conservatives: 29.8, Social: 23.7 }
		},
		{
			date: '2021-05-10',
			institute: 'Ipsos',
			results: { Greens: 19.1, Liberals: 10.5, Conservatives: 29.5, Social: 23.9 }
		},
		{
			date: '2021-06-10',
			institute: 'Kantar',
			results: { Greens: 18.9, Liberals: 10.7, Conservatives: 29.7, Social: 23.7 }
		},
		{
			date: '2021-07-10',
			institute: 'YouGov',
			results: { Greens: 19.3, Liberals: 10.4, Conservatives: 29.3, Social: 24.0 }
		},
		{
			date: '2021-08-10',
			institute: 'Ipsos',
			results: { Greens: 19.6, Liberals: 10.3, Conservatives: 29.1, Social: 24.1 }
		},
		{
			date: '2021-09-10',
			institute: 'Kantar',
			results: { Greens: 19.4, Liberals: 10.5, Conservatives: 29.4, Social: 23.8 }
		},
		{
			date: '2021-10-10',
			institute: 'YouGov',
			results: { Greens: 19.8, Liberals: 10.2, Conservatives: 29.0, Social: 24.2 }
		},
		{
			date: '2021-11-10',
			institute: 'Ipsos',
			results: { Greens: 20.1, Liberals: 10.1, Conservatives: 28.7, Social: 24.3 }
		},
		{
			date: '2021-12-10',
			institute: 'Kantar',
			results: { Greens: 19.9, Liberals: 10.3, Conservatives: 29.1, Social: 23.9 }
		},

		{
			date: '2022-01-10',
			institute: 'YouGov',
			results: { Greens: 20.3, Liberals: 10.1, Conservatives: 28.6, Social: 24.4 }
		},
		{
			date: '2022-02-10',
			institute: 'Ipsos',
			results: { Greens: 20.6, Liberals: 10.0, Conservatives: 28.3, Social: 24.6 }
		},
		{
			date: '2022-03-10',
			institute: 'Kantar',
			results: { Greens: 20.4, Liberals: 10.2, Conservatives: 28.6, Social: 24.2 }
		},
		{
			date: '2022-04-10',
			institute: 'YouGov',
			results: { Greens: 20.9, Liberals: 9.9, Conservatives: 28.1, Social: 24.8 }
		},
		{
			date: '2022-05-10',
			institute: 'Ipsos',
			results: { Greens: 21.2, Liberals: 9.8, Conservatives: 27.9, Social: 24.9 }
		},
		{
			date: '2022-06-10',
			institute: 'Kantar',
			results: { Greens: 21.0, Liberals: 10.0, Conservatives: 28.2, Social: 24.5 }
		},
		{
			date: '2022-07-10',
			institute: 'YouGov',
			results: { Greens: 21.5, Liberals: 9.8, Conservatives: 27.7, Social: 25.0 }
		},
		{
			date: '2022-08-10',
			institute: 'Ipsos',
			results: { Greens: 21.8, Liberals: 9.7, Conservatives: 27.4, Social: 25.2 }
		},
		{
			date: '2022-09-10',
			institute: 'Kantar',
			results: { Greens: 21.6, Liberals: 9.9, Conservatives: 27.8, Social: 24.8 }
		},
		{
			date: '2022-10-10',
			institute: 'YouGov',
			results: { Greens: 22.0, Liberals: 9.6, Conservatives: 27.3, Social: 25.3 }
		},
		{
			date: '2022-11-10',
			institute: 'Ipsos',
			results: { Greens: 22.3, Liberals: 9.5, Conservatives: 27.0, Social: 25.5 }
		},
		{
			date: '2022-12-10',
			institute: 'Kantar',
			results: { Greens: 22.1, Liberals: 9.7, Conservatives: 27.4, Social: 25.1 }
		},

		{
			date: '2023-01-10',
			institute: 'YouGov',
			results: { Greens: 22.6, Liberals: 9.6, Conservatives: 27.0, Social: 25.6 }
		},
		{
			date: '2023-02-10',
			institute: 'Ipsos',
			results: { Greens: 22.9, Liberals: 9.5, Conservatives: 26.7, Social: 25.7 }
		},
		{
			date: '2023-03-10',
			institute: 'Kantar',
			results: { Greens: 22.7, Liberals: 9.7, Conservatives: 27.1, Social: 25.3 }
		},
		{
			date: '2023-04-10',
			institute: 'YouGov',
			results: { Greens: 23.1, Liberals: 9.4, Conservatives: 26.6, Social: 25.9 }
		},
		{
			date: '2023-05-10',
			institute: 'Ipsos',
			results: { Greens: 23.5, Liberals: 9.3, Conservatives: 26.3, Social: 26.0 }
		},
		{
			date: '2023-06-10',
			institute: 'Kantar',
			results: { Greens: 23.2, Liberals: 9.5, Conservatives: 26.7, Social: 25.6 }
		},
		{
			date: '2023-07-10',
			institute: 'YouGov',
			results: { Greens: 23.7, Liberals: 9.3, Conservatives: 26.2, Social: 26.1 }
		},
		{
			date: '2023-08-10',
			institute: 'Ipsos',
			results: { Greens: 24.0, Liberals: 9.2, Conservatives: 25.9, Social: 26.3 }
		},
		{
			date: '2023-09-10',
			institute: 'Kantar',
			results: { Greens: 23.8, Liberals: 9.4, Conservatives: 26.3, Social: 25.9 }
		},
		{
			date: '2023-10-10',
			institute: 'YouGov',
			results: { Greens: 24.2, Liberals: 9.1, Conservatives: 25.8, Social: 26.4 }
		},
		{
			date: '2023-11-10',
			institute: 'Ipsos',
			results: { Greens: 24.5, Liberals: 9.0, Conservatives: 25.5, Social: 26.6 }
		},
		{
			date: '2023-12-10',
			institute: 'Kantar',
			results: { Greens: 24.3, Liberals: 9.2, Conservatives: 25.9, Social: 26.2 }
		},

		{
			date: '2024-01-10',
			institute: 'YouGov',
			results: { Greens: 24.8, Liberals: 9.1, Conservatives: 25.4, Social: 26.7 }
		},
		{
			date: '2024-02-10',
			institute: 'Ipsos',
			results: { Greens: 25.1, Liberals: 9.0, Conservatives: 25.1, Social: 26.9 }
		},
		{
			date: '2024-03-10',
			institute: 'Kantar',
			results: { Greens: 24.9, Liberals: 9.2, Conservatives: 25.5, Social: 26.4 }
		},
		{
			date: '2024-04-10',
			institute: 'YouGov',
			results: { Greens: 25.3, Liberals: 8.9, Conservatives: 25.0, Social: 27.1 }
		},
		{
			date: '2024-05-10',
			institute: 'Ipsos',
			results: { Greens: 25.7, Liberals: 8.8, Conservatives: 24.7, Social: 27.2 }
		},
		{
			date: '2024-06-10',
			institute: 'Kantar',
			results: { Greens: 25.4, Liberals: 9.0, Conservatives: 25.1, Social: 26.8 }
		},
		{
			date: '2024-07-10',
			institute: 'YouGov',
			results: { Greens: 25.9, Liberals: 8.8, Conservatives: 24.6, Social: 27.3 }
		},
		{
			date: '2024-08-10',
			institute: 'Ipsos',
			results: { Greens: 26.2, Liberals: 8.7, Conservatives: 24.3, Social: 27.5 }
		},
		{
			date: '2024-09-10',
			institute: 'Kantar',
			results: { Greens: 26.0, Liberals: 8.9, Conservatives: 24.7, Social: 27.1 }
		},
		{
			date: '2024-10-10',
			institute: 'YouGov',
			results: { Greens: 26.4, Liberals: 8.6, Conservatives: 24.2, Social: 27.6 }
		},
		{
			date: '2024-11-10',
			institute: 'Ipsos',
			results: { Greens: 26.7, Liberals: 8.5, Conservatives: 23.9, Social: 27.8 }
		},
		{
			date: '2024-12-10',
			institute: 'Kantar',
			results: { Greens: 26.5, Liberals: 8.7, Conservatives: 24.3, Social: 27.4 }
		},

		{
			date: '2025-01-10',
			institute: 'YouGov',
			results: { Greens: 27.0, Liberals: 8.6, Conservatives: 23.8, Social: 27.9 }
		},
		{
			date: '2025-02-10',
			institute: 'Ipsos',
			results: { Greens: 27.3, Liberals: 8.5, Conservatives: 23.5, Social: 28.1 }
		},
		{
			date: '2025-03-10',
			institute: 'Kantar',
			results: { Greens: 27.1, Liberals: 8.7, Conservatives: 23.9, Social: 27.7 }
		},
		{
			date: '2025-04-10',
			institute: 'YouGov',
			results: { Greens: 27.5, Liberals: 8.4, Conservatives: 23.4, Social: 28.3 }
		},
		{
			date: '2025-05-10',
			institute: 'Ipsos',
			results: { Greens: 27.8, Liberals: 8.3, Conservatives: 23.1, Social: 28.4 }
		},
		{
			date: '2025-06-10',
			institute: 'Kantar',
			results: { Greens: 27.6, Liberals: 8.5, Conservatives: 23.5, Social: 28.0 }
		},
		{
			date: '2025-07-10',
			institute: 'YouGov',
			results: { Greens: 28.0, Liberals: 8.3, Conservatives: 23.0, Social: 28.5 }
		},
		{
			date: '2025-08-10',
			institute: 'Ipsos',
			results: { Greens: 28.3, Liberals: 8.2, Conservatives: 22.7, Social: 28.7 }
		}
	];
</script>

<PollChart data={polls} title="National Polling (All Institutes)" />
