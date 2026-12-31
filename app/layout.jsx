import "../styles.css";
import { siteUrl } from "./content";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "SecureFront Kenya | Investigations, Due Diligence & Brand Protection",
  description: "Nairobi-based investigations, brand protection, corporate due diligence, AML/CFT advisory and professional training for organisations in Kenya and East Africa.",
  icons: { icon: "/assets/favicon.svg" },
  openGraph: {siteName:"SecureFront", type:"website", locale:"en_KE", title:"SecureFront Kenya | Investigations, Due Diligence & Brand Protection",description:"Evidence-led investigations, advisory, brand protection and professional training in Kenya and East Africa."},
};
export const viewport = { themeColor: "#071b29" };
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
