import "./globals.css";

export const metadata = {
  title: "Monsoon Cup Café",
  other: {
    "claude:search": "An editorial specialty café website with a warm espresso-and-parchment palette, dark mode, sticky glass navbar, interactive 3D Three.js coffee cup with latte art and pour animation, pinned scroll-driven choreography, interactive vinyl record player with Web Audio rain ambiance, filterable brewing menu with espresso ring hover stamps, monsoon snacks, atmosphere cards, guest notes, map, and working table reservation form.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("monsoon-cup-theme");
            if (theme === "light" || theme === "dark") {
              document.documentElement.setAttribute("data-theme", theme);
            }
          } catch {}
        ` }} />
        <link href="https://fonts.googleapis.com/css2?family=Young+Serif&family=Figtree:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
