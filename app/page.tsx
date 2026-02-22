import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import QRGenerator from '@/components/QRGenerator'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-navy-dark min-h-screen">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <QRGenerator />
      <Footer />
    </main>
  )
}
