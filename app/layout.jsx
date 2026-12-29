import "../styles.css";

export const metadata = {
  title: "Securefront — Clarity for what comes next",
  description:
    "Securefront is a Nairobi-based business consultancy for investigations, audits, and legal and regulatory support.",
};

export const viewport = {
  themeColor: "#f5f4ef",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
