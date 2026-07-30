import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import BackgroundScene from "@/components/BackgroundScene";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Konrad Hermanowski — Software Engineer",
  description: "Personal profile page: work experience, skills, and projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <BackgroundScene />
        {children}
      </body>
    </html>
  );
}
