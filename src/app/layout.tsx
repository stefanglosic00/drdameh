import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Dr. Ghassan Pascal Dameh | Chirurgie Plastică de Elită',
  description: 'Chirurgie plastică și estetică pentru pacienți care nu fac compromisuri. Rezultate naturale, siguranță și discreție absolută.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ro">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-navy text-text-light`}>
        {/* Promo Bar */}
        <div className="promo-bar animate-on-scroll">
          <div className="promo-desktop">
            <span>Concept demo • Conținut orientativ • Dezvoltat de sky.ro • <a href="mailto:dan.trifan@sky.ro">dan.trifan@sky.ro</a> • <a href="tel:+40720088880">+4 0720 088 880</a></span>
            <a className="btn btn-promo" href="https://wa.me/40720088880">WhatsApp</a>
          </div>
          <div className="promo-mobile">
            <div className="promo-left">Concept demo</div>
            <div className="promo-center">Dezvoltat de sky.ro</div>
            <div className="promo-right"><a href="tel:+40720088880">+4 0720 088 880</a></div>
          </div>
        </div>
        {children}

        {/* WhatsApp Floating Button */}
        <a href="https://wa.me/40720088880" className="floating-whatsapp fixed bottom-4 right-4 w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-colors z-50">
          <i className="fab fa-whatsapp text-2xl"></i>
        </a>
      </body>
    </html>
  )
}