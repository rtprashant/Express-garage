import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { GARAGE_INFO } from "@/data/servicesData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap"
});

export const metadata = {
  title: "Express Garage | Car Service & Repair in Ghaziabad",
  description:
    "Express Garage provides professional car servicing, repairs, diagnostics, AC service, wheel alignment and maintenance in Vasundhara, Ghaziabad. Open 24 hours.",
  keywords: [
    "Express Garage",
    "Car service in Ghaziabad",
    "Car repair in Ghaziabad",
    "Car service in Vasundhara",
    "Car maintenance in Ghaziabad",
    "Car AC service Ghaziabad",
    "Wheel alignment Ghaziabad",
    "Clutch repair Ghaziabad",
    "Car garage open 24 hours Ghaziabad",
    "Car mechanic Vasundhara"
  ],
  authors: [{ name: "Express Garage" }],
  creator: "Express Garage",
  metadataBase: new URL("https://expressgarage.in"),
  openGraph: {
    title: "Express Garage | Car Service & Repair in Ghaziabad",
    description:
      "Reliable car servicing, repairs and maintenance in Vasundhara, Ghaziabad. Open 24 hours with 4.7★ Google rating.",
    url: "https://expressgarage.in",
    siteName: "Express Garage",
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Express Garage | Car Service & Repair in Ghaziabad",
    description:
      "4.7★ Rated Car Servicing, Diagnostics, AC & Clutch Repairs in Vasundhara, Ghaziabad. Open 24 Hours."
  },
  robots: {
    index: true,
    follow: true
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: GARAGE_INFO.name,
  image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1200&q=80",
  "@id": "https://expressgarage.in",
  url: "https://expressgarage.in",
  telephone: "+919582008080",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 4, Pocket A, Sec-10A",
    addressLocality: "Vasundhara, Ghaziabad",
    addressRegion: "Uttar Pradesh",
    postalCode: "201012",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 28.6657,
    longitude: 77.3718
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    opens: "00:00",
    closes: "23:59"
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "282",
    bestRating: "5",
    worstRating: "1"
  },
  areaServed: [
    "Vasundhara",
    "Vaishali",
    "Indirapuram",
    "Sahibabad",
    "Ghaziabad",
    "Delhi NCR"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} scroll-smooth dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#090b0e] text-[#f8fafc] font-sans antialiased min-h-screen selection:bg-[#ef233c] selection:text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}
