export type Coordinates = { lat: number; lon: number };

export function getBrowserLocation(): Promise<Coordinates> {
	return new Promise((resolve, reject) => {
		if (!("geolocation" in navigator)) {
			return reject(new Error("Geolocation not supported"));
		}
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude });
			},
			(err) => reject(err),
			{ enableHighAccuracy: true, maximumAge: 60000, timeout: 10000 }
		);
	});
}

