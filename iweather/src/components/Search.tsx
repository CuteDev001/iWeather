"use client";

import { useEffect, useRef, useState } from "react";

type Suggestion = { name: string; lat: number; lon: number; country?: string };

export default function Search({ onSelect }: { onSelect: (s: Suggestion) => void }) {
	const [query, setQuery] = useState("");
	const [results, setResults] = useState<Suggestion[]>([]);
	const controller = useRef<AbortController | null>(null);

	useEffect(() => {
		if (query.trim().length < 2) {
			setResults([]);
			return;
		}
		controller.current?.abort();
		controller.current = new AbortController();
		const run = async () => {
			const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
				query
			)}&limit=5&appid=${process.env.NEXT_PUBLIC_OWM_PUBLIC || process.env.OPENWEATHER_API_KEY}`;
			const res = await fetch(url, { signal: controller.current!.signal });
			if (!res.ok) return;
			const data = await res.json();
			setResults(
				(data as any[]).map((d) => ({ name: `${d.name}, ${d.country}`, lat: d.lat, lon: d.lon }))
			);
		};
		run();
		return () => controller.current?.abort();
	}, [query]);

	return (
		<div className="relative w-full">
			<input
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder="Search city..."
				className="w-full bg-card border border-gray-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent"
				aria-label="Search city"
			/>
			{results.length > 0 && (
				<ul className="absolute z-10 mt-1 w-full bg-card border border-gray-700 rounded-md overflow-hidden">
					{results.map((r) => (
						<li
							key={`${r.name}-${r.lat}`}
							className="px-3 py-2 hover:bg-gray-800 cursor-pointer"
							onClick={() => onSelect(r)}
						>
							{r.name}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}

