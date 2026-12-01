import "@fontsource-variable/anaheim";
import "./globals.css";
import NavigationBar from "./components/NavigationBar";
import Footer from "./components/Footer";
import { defaultOgImage } from "@/lib/og-image";

export const metadata = {
  title: {
    default: "Alpath",
    template: "%s",
  },
  description:
    "Alpath Engineering delivers digital solutions that work as hard as your business, blending strategy, design, and engineering for ambitious teams.",
  metadataBase: new URL("https://www.alpathengineering.com"),
  openGraph: {
    title: "Alpath",
    description:
      "Digital solutions working as hard as your business, partner with Alpath Engineering for strategy, design, and product engineering.",
    url: "/",
    siteName: "Alpath Engineering",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alpath",
    description:
      "Digital solutions working as hard as your business, partner with Alpath Engineering for strategy, design, and product engineering.",
    images: [defaultOgImage.url],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-title" content="Alpath Engineering" />
      </head>
      {/* Browser extensions such as Grammarly add body attributes before hydration.
          Suppress only this element's attribute warning; descendants remain checked. */}
      <body suppressHydrationWarning>
        <NavigationBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
