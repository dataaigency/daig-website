import { useTranslation } from 'react-i18next'
import Link from '../components/SiteLink'
import StripeBand from '../components/StripeBand'
import ClientMarquee from '../components/ClientMarquee'
import Reveal from '../components/Reveal'
import FlowDiagram from '../components/FlowDiagram'
import Handover from '../components/Handover'
import ProblemChain from '../components/flows/ProblemChain'
import { SERVICE_PAGES } from './ServiceDetail'
import { IconLayers, IconPipeline, IconChart, IconShield } from '../components/icons'
import { getPosts, formatPostDate } from '../lib/posts'
import { LINKS } from '../links'
import './home.css'

type ServiceItem = { title: string; what: string; get: string; stack: string[] }
type TechRow = { job: string; microsoft: string; google: string }
const icons = [IconLayers, IconPipeline, IconChart, IconShield]

export default function Home() {
  const { t } = useTranslation()
  const services = t('services.items', { returnObjects: true }) as ServiceItem[]
  const techColumns = t('services.tech.columns', { returnObjects: true }) as string[]
  const techRows = t('services.tech.rows', { returnObjects: true }) as TechRow[]
  const latest = getPosts().slice(0, 3)
  return (
    <>
      <section className="hero dark">
        <div className="container hero__inner">
          <div className="hero__text">
            <p className="eyebrow">{t('hero.eyebrow')}</p>
            <h1>{t('hero.title')}</h1>
            <p className="hero__sub">{t('hero.sub')}</p>
            <div className="hero__actions">
              <a className="btn btn--flash" href={LINKS.booking} target="_blank" rel="noopener noreferrer">{t('hero.cta')}</a>
              <Link className="hero__secondary" to="/about">{t('hero.secondary')}</Link>
            </div>
            <p className="hero__note">{t('hero.note')}</p>
          </div>
          <img className="hero__logo" src="/logo-white-600.webp" alt="" width={300} height={300} />
        </div>
      </section>
      <StripeBand variant="cut-exit" />

      <section className="prob container">
        <Reveal>
          <p className="eyebrow">{t('problems.label')}</p>
          <h2 style={{ fontSize: 30, marginTop: 12, maxWidth: 640 }}>{t('problems.title')}</h2>
          <p className="prob__intro">{t('problems.intro')}</p>
        </Reveal>
        <Reveal delay={120}>
          <ProblemChain />
        </Reveal>
      </section>

      <StripeBand variant="cut" />
      <section className="flowsec dark">
        <div className="container">
          <Reveal>
            <p className="eyebrow">{t('flow.label')}</p>
            <h2 style={{ fontSize: 30, marginTop: 12 }}>{t('flow.title')}</h2>
            <p className="flowsec__sub">{t('flow.sub')}</p>
          </Reveal>
          <Reveal delay={150}>
            <FlowDiagram />
          </Reveal>
        </div>
      </section>
      <StripeBand variant="cut-exit" />

      <section className="svc container">
        <Reveal>
          <div className="svc__head">
            <img className="svc__logo" src="/logo-full-260.webp" alt="" width={130} height={130} loading="lazy" />
            <div>
              <p className="eyebrow">{t('services.homeLabel')}</p>
              <h2 style={{ fontSize: 30, marginTop: 8 }}>{t('services.title')}</h2>
              <p style={{ marginTop: 10, maxWidth: 560, color: 'var(--graphite)', fontSize: 14.5 }}>{t('services.homeSub')}</p>
            </div>
          </div>
        </Reveal>
        <div className="svc__grid">
          {services.map((s, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={s.title} delay={i * 90}>
                <article className="svc__card">
                  <div className="svc__index">0{i + 1}</div>
                  <Icon />
                  <h3><Link className="svc__link" to={`/services/${SERVICE_PAGES[i].slug}`}>{s.title}</Link></h3>
                  <p>{s.what}</p>
                  <p className="svc__label">{t('services.getLabel')}</p>
                  <p className="svc__get">{s.get}</p>
                  <div className="svc__foot">
                    <p className="svc__label">{t('services.stackLabel')}</p>
                    <ul className="svc__stack">
                      {s.stack.map((tool) => <li key={tool}>{tool}</li>)}
                    </ul>
                    <span className="svc__more" aria-hidden="true">{t('services.more')} →</span>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
        <Reveal>
          <div className="tech">
            <div>
              <h3 className="tech__title">{t('services.tech.title')}</h3>
              <p className="tech__sub">{t('services.tech.sub')}</p>
            </div>
            <div>
              <table className="tech__table" aria-label={t('services.tech.tableLabel')}>
                <thead>
                  <tr>{techColumns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {techRows.map((r) => (
                    <tr key={r.job}>
                      <th scope="row">{r.job}</th>
                      <td>{r.microsoft}</td>
                      <td>{r.google}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="tech__both"><strong>{t('services.tech.bothLabel')}:</strong> {t('services.tech.both')}</p>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="tech">
            <h3 className="tech__title">{t('services.europe.title')}</h3>
            <p className="tech__europe">{t('services.europe.body')}</p>
          </div>
        </Reveal>
        <p style={{ marginTop: 20 }}><Link to="/services">{t('services.cta')} →</Link></p>
      </section>

      <StripeBand variant="cut" />
      <Handover />
      <StripeBand variant="cut-exit" />

      <section className="reading container">
        <Reveal>
          <p className="eyebrow">{t('reading.label')}</p>
          <h2 style={{ fontSize: 30, marginTop: 12 }}>{t('reading.title')}</h2>
          <ul className="reading__list">
            {latest.map((p) => (
              <li key={p.slug}>
                <time dateTime={p.date}>{formatPostDate(p.date)}</time>
                <Link to={`/work/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 20 }}><Link to="/work">{t('reading.cta')} →</Link></p>
        </Reveal>
      </section>

      <StripeBand variant="stripes" />
      <section className="process container">
        <Reveal>
          <p className="eyebrow">{t('process.label')}</p>
          <h2>{t('process.title')}</h2>
          <div className="process__row">
            <a className="btn btn--primary" href={LINKS.booking} target="_blank" rel="noopener noreferrer">{t('process.cta')}</a>
            <span className="process__note">{t('process.note')}</span>
          </div>
        </Reveal>
      </section>

      <StripeBand variant="stripes" />
      <Reveal>
        <ClientMarquee />
      </Reveal>
    </>
  )
}
