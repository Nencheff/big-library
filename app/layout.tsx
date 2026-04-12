import type { Metadata, Viewport } from "next";
import { Lato, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Footer from "./components/Footer";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Big Library",
  description: "Big Library by Scrimba.com",
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
	<html lang="en">
		<body className={`${nunitoSans.className} ${lato.variable} antialiased`}>
			<div 
				className="grid grid-rows-[115px_1fr_20px] items-center min-h-screen gap-16 font-[family-name:var(--font-geist-sans)] max-w-[2560px] m-auto"
			>
				<Header>
					<Navbar />
				</Header>

				{children}

				<Footer />
			</div>
		</body>
	</html>
  );
}
