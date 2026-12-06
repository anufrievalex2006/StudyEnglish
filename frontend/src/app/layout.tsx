import type { Metadata } from "next";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";
import "./globals.css";

import { Providers } from "./providers";

export const metadata: Metadata = {
	title: "StudyEnglish",
	description: "Сервис для изучения английского языка",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="ru">
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
