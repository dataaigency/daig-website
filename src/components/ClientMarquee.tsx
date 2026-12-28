import { useTranslation } from 'react-i18next'
import './client-marquee.css'

type LogoSize = 'tall' | 'mid' | 'wide'
const LOGOS: { src: string; alt: string; size: LogoSize; width: number; height: number }[] = [
  { src: '/partners/bnp-paribas-fortis.png', alt: 'BNP Paribas Fortis', size: 'wide', width: 295, height: 67 },
  { src: '/partners/as-adventure.png', alt: 'A.S.Adventure', size: 'tall', width: 173, height: 120 },
  { src: '/partners/capturetech.png', alt: 'CaptureTech', size: 'wide', width: 377, height: 68 },
  { src: '/partners/ten-lives.png', alt: 'Ten Lives', size: 'mid', width: 179, height: 92 },
  { src: '/partners/bever.png', alt: 'Bever', size: 'wide', width: 312, height: 68 },
  { src: '/partners/ivy.png', alt: 'Ivy', size: 'mid', width: 182, height: 92 },
  { src: '/partners/duvel-moortgat.png', alt: 'Duvel Moortgat', size: 'wide', width: 220, height: 68 },
  { src: '/partners/cotswold-outdoor.png', alt: 'Cotswold Outdoor', size: 'mid', width: 209, height: 92 },
  { src: '/partners/storage24.png', alt: 'Storage 24', size: 'wide', width: 415, height: 51 },
  { src: '/partners/bodhiac.png', alt: 'Bodhiac', size: 'wide', width: 220, height: 68 },
]

export default function ClientMarquee() {
  const { t } = useTranslation()
  return (
    <section className="clients" aria-label={t('clients.label')}>
      <div className="container">
        <div className="clients__head">
          <p className="eyebrow">{t('clients.label')}</p>
          <span className="clients__ticks" aria-hidden="true" />
        </div>
        <div className="clients__marquee">
          <div className="clients__track">
            {[0, 1].map((copy) => (
              <ul className="clients__set" key={copy} aria-hidden={copy === 1 || undefined}>
                {LOGOS.map((l) => (
                  <li key={l.src} className={`clients__item clients__item--${l.size}`}>
                    <img src={l.src} alt={copy === 0 ? l.alt : ''} width={l.width} height={l.height} loading="lazy" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
