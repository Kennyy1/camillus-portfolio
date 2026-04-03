import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Camillus Ekene Njoku | Lecturer, AI Researcher, and Computer Engineer",
  description:
    "Portfolio of Camillus Ekene Njoku, Assistant Lecturer, PhD Candidate, and Computer Engineer focused on intelligent systems, secure computing, predictive modelling, and research collaboration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${fraunces.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[color:var(--background)] text-[color:var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}
