import localFont from "next/font/local";
import "./globals.css";
import { DEFAULTS } from "@/data/site";
import { getContent } from "@/lib/content";
import { buildMetadata, buildJsonLd } from "./seo";

const sans = localFont({
  src: "../fonts/sans.woff2",
  weight: "200 800",
  variable: "--f-sans",
  display: "swap",
  adjustFontFallback: false,
});

export async function generateMetadata() {
  return buildMetadata(await getContent());
}

export const viewport = {
  themeColor: DEFAULTS.SITE.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const c = await getContent();
  return (
    <html lang={c.SITE.lang} dir={c.SITE.dir} className={sans.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // الهروب من "<" عشان محتوى فيه </script> ميكسرش الصفحة
            __html: JSON.stringify(buildJsonLd(c)).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}