import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
	const { searchParams } = new URL(req.url);
	const lat = searchParams.get("lat");
	const lon = searchParams.get("lon");
	if (!lat || !lon) {
		return new Response(JSON.stringify({ error: "lat and lon required" }), { status: 400 });
	}
	const apiKey = process.env.OPENWEATHER_API_KEY;
	const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely&units=metric&appid=${apiKey}`;
	const res = await fetch(url, { next: { revalidate: 300 } });
	const data = await res.json();
	return new Response(JSON.stringify(data), { headers: { "content-type": "application/json" } });
}

