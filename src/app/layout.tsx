import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./global.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio — Neural Glass & Kinetic Light",
  description:
    "Full Stack AI Engineer — Spatial interfaces, neural architectures, and kinetic systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        {/* Scanline overlay */}
        <div className="scanline" />
        {/* Floating dust particles */}
        {[...Array(20)].map((_, i) => (
          <div
  key={i}
  className="dust-particle"
        style={
          {
            left: `${(i * 37) % 100}%`,
            top: `${(i * 61) % 100}%`,
            animationDelay: `${(i * 0.4) % 8}s`,
            animationDuration: `${6 + (i % 6)}s`,
            "--tx": `${((i * 17) % 41) - 20}px`,
            "--ty": `${((i * 29) % 41) - 20}px`,
          } as React.CSSProperties
        }
      />
        ))}
        {/* Noise texture */}
        <div className="fixed inset-0 opacity-[0.015] pointer-events-none z-0">
          <div
            className="absolute inset-0 bg-noise-texture bg-noise"
            style={{ backgroundSize: "2px 2px" }}
          />
        </div>
        {children}
      </body>
    </html>
  );
}