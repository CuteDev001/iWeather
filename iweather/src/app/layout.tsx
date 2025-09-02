export const metadata = {
	title: "iWeather",
	description: "Modern weather dashboard",
};

import "./globals.css";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" className="dark">
			<body className="bg-background text-white antialiased min-h-screen">
				{children}
			</body>
		</html>
	);
}

