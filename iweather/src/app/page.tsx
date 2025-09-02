"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Search from "../components/Search";
import { getBrowserLocation } from "../lib/geo";

const Clock = () => {
	const [now, setNow] = useState<Date>(new Date());
	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 1000);
		return () => clearInterval(id);
	}, []);
	return (
		<div aria-live="polite" className="text-sm text-gray-400">
			{now.toLocaleString()}
		</div>
	);
};

const Map = dynamic(() => import("../components/Map"), { ssr: false });

export default function HomePage() {
	const [center, setCenter] = useState<[number, number] | null>(null);

	useEffect(() => {
		getBrowserLocation()
			.then((c) => setCenter([c.lon, c.lat]))
			.catch(() => setCenter([0, 0]));
	}, []);

	return (
		<main className="p-4 md:p-8 max-w-7xl mx-auto grid gap-4 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
			<header className="md:col-span-3 lg:col-span-4 flex items-center justify-between bg-card rounded-xl p-4 shadow-card gap-3">
				<h1 className="text-xl font-semibold tracking-tight">iWeather</h1>
				<div className="flex-1 max-w-xl"><Search onSelect={(s)=> setCenter([s.lon, s.lat])} /></div>
				<Clock />
			</header>

			<section className="bg-card rounded-xl p-6 shadow-card h-48">Current Weather</section>
			<section className="bg-card rounded-xl p-6 shadow-card h-48 md:col-span-2">Air Quality / UV</section>
			<section className="bg-card rounded-xl p-6 shadow-card h-48">Sunrise / Wind</section>

			<section className="bg-card rounded-xl p-6 shadow-card md:col-span-3 lg:col-span-4 h-96">
				<Map key={center?.join(",")} />
			</section>
		</main>
	);
}

