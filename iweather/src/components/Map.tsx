"use client";

import { useEffect, useRef } from "react";

export default function Map() {
	const ref = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		let mapboxgl: any;
		let map: any;
		(async () => {
			const mod = await import("mapbox-gl");
			mapboxgl = mod.default;
			mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";
			if (!ref.current) return;
			map = new mapboxgl.Map({
				container: ref.current,
				style: "mapbox://styles/mapbox/dark-v11",
				center: [0, 0],
				zoom: 1.6,
			});
		})();
		return () => {
			if (map && map.remove) map.remove();
		};
	}, []);

	return <div ref={ref} className="w-full h-full rounded-lg" aria-label="Map" />;
}

