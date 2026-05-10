import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geist = Geist({
    variable: "--font-geist",
    subsets: ["latin"],
    display: "swap",
});

const spaceGrotesk = Space_Grotesk({
    variable: "--font-space-grotesk",
    subsets: ["latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Coms Advance Engineering | Transforming Concepts into Digital Experiences",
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
            className={`${geist.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
        >
            <body suppressHydrationWarning className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
