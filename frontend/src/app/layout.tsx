import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'AI Financial Advisor',
  description: 'NLP-powered market analysis and strategy generation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <header className="mb-12 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 mb-4 drop-shadow-sm">
                AI Financial Advisor
              </h1>
              <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                Real-time market sentiment analysis and personalized investment strategy, powered by NLP.
              </p>
            </header>
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
