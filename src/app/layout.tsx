import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    display: "swap",
});

const spaceGrotesk = Space_Grotesk({
    variable: "--font-space-grotesk",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Coms Advance Engineering | Transforming Concepts into Seamless Experiences",
    description:
        "We build cutting-edge web applications, AI-powered platforms, and blockchain solutions that propel your business into the future.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
        >
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
