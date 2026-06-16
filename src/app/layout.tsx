import "./globals.css";

export const metadata = {
  title: "Nexora",
  description: "A calm focus workspace",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* 🔥 FORCE favicon بدون metadata cache */}
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}