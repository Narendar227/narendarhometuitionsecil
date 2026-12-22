import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Narendar Home Tuitions ECIL | Home Tutors in ECIL, Secunderabad',
    template: '%s | Narendar Home Tuitions ECIL',
  },
  description:
    'Narendar Home Tuitions ECIL helps families enquire about one-to-one home tuition in ECIL, Secunderabad for school classes, core subjects and CBSE, ICSE or State Board learning needs.',
  keywords: [
    'home tuition Hyderabad',
    'home tutors ECIL',
    'home tuition ECIL',
    'private tutors Hyderabad',
    'CBSE tuition Hyderabad',
    'ICSE home tuition Hyderabad',
    'home tuition in A. S. Rao Nagar',
    'one on one tutoring ECIL',
    'Narendar Home Tuitions ECIL',
    'home tutors in Sainikpuri',
    'tutors near Kushaiguda',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions',
    title: 'Narendar Home Tuitions ECIL | Home Tutors in ECIL, Secunderabad',
    description:
      'Expert home tutors for school students in ECIL and nearby North East Hyderabad neighborhoods. Personalized learning with experienced tutors. Learn Today, Lead Tomorrow.',
    images: [
      {
        url: '/images/narendar-logo-ecil.png',
        width: 1536,
        height: 1024,
        alt: 'Narendar Home Tuitions ECIL logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Narendar Home Tuitions ECIL | Home Tutors in ECIL, Secunderabad',
    description:
      'Home tuition enquiries for school students in ECIL and nearby North East Hyderabad neighborhoods.',
    images: ['/images/narendar-logo-ecil.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#002E65',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions',
  image: `${siteUrl}/images/narendar-logo-ecil.png`,
  url: siteUrl,
  telephone: '+91-6304079622',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for families in ECIL, Secunderabad, including nearby North East Hyderabad neighborhoods.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'FHFF+J9, ECIL, Secunderabad',
    addressLocality: 'Secunderabad',
    addressRegion: 'Telangana',
    postalCode: '500062',
    addressCountry: 'IN',
  },
  areaServed: [
    'ECIL',
    'A. S. Rao Nagar',
    'Sainikpuri',
    'Kushaiguda',
    'Kapra',
    'Neredmet',
    'Dammaiguda',
    'Nagaram',
    'Yapral',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
