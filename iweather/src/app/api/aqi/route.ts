import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
	const { searchParams } = new URL(req.url);
	const lat = searchParams.get("lat");
	const lon = searchParams.get("lon");
	if (!lat || !lon) {
		return new Response(JSON.stringify({ error: "lat and lon required" }), { status: 400 });
	}
	const token = process.env.AQICN_API_TOKEN;
	const url = `https://api.waqi.info/feed/geo:${lat};${lon}/?token=${token}`;
	const res = await fetch(url, { next: { revalidate: 600 } });
	const data = await res.json();
	return new Response(JSON.stringify(data), { headers: { "content-type": "application/json" } });
}

