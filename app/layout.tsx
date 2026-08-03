import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashwin S — AI & Machine Learning Engineer",
  description:
    "Portfolio of Ashwin S, a pre-final year Computer Science & Engineering undergraduate specializing in Artificial Intelligence & Machine Learning. Building intelligent software, scalable AI systems, and modern web applications.",
  keywords: [
    "Ashwin S",
    "AI Engineer",
    "Machine Learning",
    "Portfolio",
    "Computer Science",
    "Deep Learning",
    "Python",
    "Full Stack Developer",
  ],
  authors: [{ name: "Ashwin S" }],
  openGraph: {
    title: "Ashwin S — AI & Machine Learning Engineer",
    description:
      "Portfolio of Ashwin S — Building intelligent software, scalable AI systems, and modern web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
