import "../styles.css";

export const metadata = {
  title: "SecureFront | Investigations, Security & Governance Advisory",
  description: "SecureFront Investigative Consultancy Ltd — investigations, financial crime, security governance and institutional capacity building in East Africa.",
  icons: { icon: "/assets/favicon.svg" },
};

export const viewport = { themeColor: "#071b29" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
