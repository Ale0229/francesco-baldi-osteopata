import { FaMapMarkerAlt, FaPhone, FaClock, FaWhatsapp } from 'react-icons/fa'

const MAPS_URL = 'https://maps.app.goo.gl/FrVxpqYBjTkkHPYz8'
const WA_URL = 'https://wa.me/393286674420?text=Buongiorno%2C%20vorrei%20prenotare%20una%20visita%20con%20il%20Dott.%20Baldi.%20Resto%20in%20attesa%20di%20un%20suo%20riscontro.'

const orari = [
  { giorni: 'Lun – Ven', fasce: ['08:30 – 13:00', '15:00 – 20:30'] },
  { giorni: 'Sab – Dom', fasce: ['Chiuso'] },
]

export default function ContactInfoSection() {
  return (
    <div className="flex flex-col gap-8">
      {/* Titolo colonna */}
      <div>
        <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-sage">
          Dove siamo
        </p>
        <h2 className="font-serif text-[clamp(1.4rem,2.5vw,1.8rem)] font-semibold leading-tight text-navy">
          Vieni a trovarci
        </h2>
        <div className="mt-3 h-0.5 w-8 bg-sage" />
        <p className="mt-4 text-[0.88rem] leading-relaxed text-body/70">
          Lo studio si trova a Modugno, a pochi minuti da Bari e comodamente raggiungibile dall&apos;uscita A14 Bari Nord/Modugno. Parcheggio disponibile nelle vicinanze.
        </p>
        <p className="mt-3 text-[0.88rem] leading-relaxed text-body/70">
          Per fissare una visita, chiamami negli orari di apertura, oppure scrivimi su WhatsApp in qualsiasi momento: ti risponderò il prima possibile, anche fuori orario.
        </p>
      </div>

      {/* Info items */}
      <div className="flex flex-col gap-5">
        {/* Indirizzo */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-sage/30 bg-sage/10">
            <FaMapMarkerAlt className="text-[0.88rem] text-sage" />
          </div>
          <div>
            <p className="mb-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
              Indirizzo
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.91rem] leading-snug text-sage underline transition-colors duration-200 hover:text-sage/70"
            >
              Via Cesare Battisti, 91 — Modugno (BA)
            </a>
          </div>
        </div>

        {/* Telefono */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-sage/30 bg-sage/10">
            <FaPhone className="text-[0.88rem] text-sage" />
          </div>
          <div>
            <p className="mb-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
              Telefono
            </p>
            <a
              href="tel:+393286674420"
              className="inline-flex items-center gap-1.5 text-[0.91rem] text-sage underline transition-colors duration-200 hover:text-sage/70"
            >
              328 667 4420
            </a>
          </div>
        </div>

        {/* Orari */}
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-sage/30 bg-sage/10">
            <FaClock className="text-[0.88rem] text-sage" />
          </div>
          <div>
            <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy">
              Orari
            </p>
            <div className="flex flex-col gap-1.5">
              {orari.map(({ giorni, fasce }) => (
                <div key={giorni} className="flex gap-3 text-[0.88rem]">
                  <span className="w-24 flex-shrink-0 font-medium text-navy">
                    {giorni}
                  </span>
                  <span className="text-muted">{fasce.join(' · ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottone WhatsApp */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 self-start rounded-[5px] bg-sage px-5 py-3 text-[0.83rem] font-medium tracking-[0.05em] text-off-white transition-all duration-200 hover:bg-sage/85 hover:-translate-y-px hover:shadow-md"
      >
        <FaWhatsapp className="text-[1.1rem]" />
        Scrivici su WhatsApp
      </a>
    </div>
  )
}
