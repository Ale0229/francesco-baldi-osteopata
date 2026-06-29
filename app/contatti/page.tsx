import { Metadata } from 'next'
import ContactHeroSection from '@/components/contatti/ContactHeroSection'
import ContactInfoSection from '@/components/contatti/ContactInfoSection'
import ContactMapWrapper from '@/components/contatti/ContactMapWrapper'

export const metadata: Metadata = {
  title: 'Contatti | Dott. Francesco Baldi — Osteopata Modugno',
  description:
    'Prenota una visita osteopatica a Modugno (BA). Contatta il Dott. Francesco Baldi per informazioni o appuntamenti.',
}

export default function ContattiPage() {
  return (
    <>
      <ContactHeroSection />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <ContactInfoSection />
            <div
              className="min-h-[420px] overflow-hidden rounded-[5px] border border-sage/20 lg:min-h-[560px]"
              style={{ isolation: 'isolate' }}
            >
              <ContactMapWrapper />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
