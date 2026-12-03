import type { Metadata, Viewport } from "next";
import { Gemunu_Libre, Yaldevi } from "next/font/google";
import { contact } from "@/data/content";
import { Curtain } from "@/components/fx";
import { MotionRoot } from "@/components/motion-root";
import "./globals.css";

// Both families were drawn in Sri Lanka and hold Sinhala and Latin in one design.
const display = Gemunu_Libre({
  subsets: ["latin", "sinhala"],
  variable: "--font-gemunu",
  display: "swap",
});
const body = Yaldevi({
  subsets: ["latin", "sinhala"],
  variable: "--font-yaldevi",
  display: "swap",
});

const title = "Samitha Fernando | Mathematics, Grades 6–11";
const description =
  "O/L mathematics classes in Sinhala and English medium, at Maxicon Institute Kiribathgoda and online. Class times, seminars and contact details.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, images: ["/og.jpg"], type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a1636" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Samitha Fernando",
  alternateName: "සමිත ප්‍රනාන්දු",
  jobTitle: "Mathematics teacher",
  alumniOf: "University of Colombo",
  worksFor: {
    "@type": "EducationalOrganization",
    name: "Maxicon Institute",
    address: "Kiribathgoda, Sri Lanka",
  },
  telephone: contact.phones.map((p) => p.tel),
  sameAs: [contact.facebook],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Curtain />
        <MotionRoot />
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
