import { ACCENT as accent } from "../accent";
import { HOME } from "../content/home";
import { ROUTES, UI, type Lang } from "../i18n";
import ConsultDialog from "./ConsultDialog";
import CountNumber from "./CountNumber";
import CountUp from "./CountUp";
import LiveLog from "./LiveLog";
import RotatingWord from "./RotatingWord";
import { SiteFooter, SiteHeader } from "./SiteChrome";

const SERIF = "'Literata', Georgia, serif";
const MONO = "'JetBrains Mono', monospace";
const LABEL = { fontFamily: MONO, fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#55504A' } as const;
const H2 = { margin: '0', fontFamily: SERIF, fontWeight: '400', fontSize: 'clamp(32px, 3.8vw, 54px)', lineHeight: '1.1', letterSpacing: '-0.02em', textWrap: 'balance' } as const;
const ROW_GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))' } as const;

// The homepage layout. All text comes from app/content/home.ts for the given language.
export default function HomePage({ lang }: { lang: Lang }) {
  const c = HOME[lang];
  const ui = UI[lang];
  const routes = ROUTES[lang];
  const marquee = (hidden: boolean) => (
    <div aria-hidden={hidden || undefined} style={{ display: 'flex', gap: '56px', padding: '22px 28px', fontFamily: SERIF, fontSize: '22px', whiteSpace: 'nowrap' }}>
      {c.marquee.items.map((item) => (
        <span key={item} style={{ display: 'contents' }}><span>{item}</span><span aria-hidden="true" style={{ color: '#A39C8E' }}>✕</span></span>
      ))}
      <span style={{ color: accent, fontStyle: 'italic' }}>{c.marquee.highlight}</span><span aria-hidden="true" style={{ color: '#A39C8E' }}>✕</span>
    </div>
  );
  const testimonial = c.caseStudy.testimonial;

  return (
    <div style={{ background: '#F4F1EA', color: '#1E1B16', fontFamily: "'Golos Text', 'Segoe UI', Arial, sans-serif", fontSize: '17px', lineHeight: '1.6' }}>
      <SiteHeader lang={lang} page="home" />

      <section id="top" style={{ position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: '0', backgroundImage: 'linear-gradient(#E2DCCF 1px, transparent 1px), linear-gradient(90deg, #E2DCCF 1px, transparent 1px)', backgroundSize: '32px 32px', backgroundPosition: 'center top', WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 80%)', maskImage: 'radial-gradient(ellipse 75% 70% at 50% 35%, #000 35%, transparent 80%)' }}></div>
        <div style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '104px 32px 88px' }}>
          <span aria-hidden="true" style={{ position: 'absolute', top: '72px', left: '32px', width: '14px', height: '14px', borderTop: '1px solid #1E1B16', borderLeft: '1px solid #1E1B16' }}></span>
          <span aria-hidden="true" style={{ position: 'absolute', top: '72px', right: '32px', width: '14px', height: '14px', borderTop: '1px solid #1E1B16', borderRight: '1px solid #1E1B16' }}></span>
          <span aria-hidden="true" style={{ position: 'absolute', bottom: '56px', left: '32px', width: '14px', height: '14px', borderBottom: '1px solid #1E1B16', borderLeft: '1px solid #1E1B16' }}></span>
          <span aria-hidden="true" style={{ position: 'absolute', bottom: '56px', right: '32px', width: '14px', height: '14px', borderBottom: '1px solid #1E1B16', borderRight: '1px solid #1E1B16' }}></span>
          <p style={{ ...LABEL, margin: '0 0 28px', padding: '0 24px' }}>{c.hero.eyebrow}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 64px', alignItems: 'flex-end', padding: '0 24px' }}>
            <h1 style={{ flex: '999 1 640px', minWidth: '0', margin: '0', fontFamily: SERIF, fontWeight: '400', fontSize: 'clamp(44px, 6vw, 92px)', lineHeight: '1.04', letterSpacing: '-0.025em' }}>{c.hero.titleBefore}<RotatingWord words={c.hero.words} />{c.hero.titleAfter}</h1>
            <div style={{ flex: '1 1 280px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px', paddingTop: '20px', borderTop: '1px solid #1E1B16' }}>
              <p style={{ margin: '0', color: '#3C3832' }}>{c.hero.text}</p>
              <a href="#contact" data-consult className="nb-btn" style={{ textDecoration: 'none', background: '#1E1B16', color: '#F4F1EA', padding: '15px 22px', alignSelf: 'flex-start', minHeight: '24px', display: 'flex', alignItems: 'center', fontWeight: '500' }}>{ui.cta}</a>
            </div>
          </div>
          <figure aria-label={c.hero.logAria} style={{ margin: '64px 24px 0', border: '1px solid #1E1B16', background: '#FBF9F4' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center', padding: '12px 18px', borderBottom: '1px solid #1E1B16', fontFamily: MONO, fontSize: '12px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              <span style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><span aria-hidden="true" style={{ width: '8px', height: '8px', borderRadius: '50%', background: accent, animation: 'nb-blink 1.6s ease-in-out infinite' }}></span>{c.hero.logTitle}</span>
              <span style={{ color: '#55504A' }}>{c.hero.logTag}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', fontFamily: MONO, fontSize: '14px' }}>
              <LiveLog events={c.hero.events} />
            </div>
          </figure>
        </div>
      </section>

      <section aria-label={c.marquee.aria} style={{ borderTop: '1px solid #1E1B16', borderBottom: '1px solid #1E1B16', overflow: 'hidden' }}>
        <div style={{ display: 'flex', width: 'max-content', animation: 'nb-marquee 40s linear infinite' }}>
          {marquee(false)}
          {marquee(true)}
        </div>
      </section>

      <section id="results" aria-label={c.stats.aria} style={{ maxWidth: '1200px', margin: '0 auto', padding: '88px 32px 0' }}>
        <p style={{ ...LABEL, margin: '0 0 40px' }}>{c.stats.label}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: '40px' }}>
          {c.stats.items.map((s) => (
            <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid #1E1B16', paddingTop: '20px' }}>
              <span style={{ fontFamily: SERIF, fontSize: 'clamp(52px, 5.4vw, 76px)', lineHeight: '1', color: accent, whiteSpace: 'nowrap' }}>{s.prefix && <span style={{ fontSize: '0.36em', marginRight: '0.35em' }}>{s.prefix}</span>}<CountUp to={s.to} /><span style={{ fontSize: '0.5em' }}>{s.suffix}</span></span>
              <span style={{ color: '#3C3832' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="automations" style={{ maxWidth: '1200px', margin: '0 auto', padding: '104px 32px 96px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 64px', marginBottom: '48px' }}>
          <p style={{ ...LABEL, flex: '1 1 220px', margin: '0' }}>{c.automations.label}</p>
          <div style={{ flex: '999 1 600px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 style={H2}>{c.automations.title}</h2>
            <p style={{ margin: '0', fontSize: '19px', color: '#3C3832', maxWidth: '640px' }}>{c.automations.text}</p>
          </div>
        </div>
        <div style={{ ...ROW_GRID, gap: '12px 24px', padding: '0 0 12px', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#55504A', borderBottom: '1px solid #1E1B16' }}>
          {c.automations.columns.map((col) => <span key={col}>{col}</span>)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {c.automations.rows.map(([when, does, result]) => (
            <div key={when} style={{ ...ROW_GRID, gap: '8px 24px', padding: '24px 0', borderBottom: '1px solid #C9C2B4' }}>
              <span style={{ fontFamily: SERIF, fontSize: '22px', lineHeight: '1.3' }}>{when}</span>
              <span style={{ color: '#3C3832' }}>{does}</span>
              <span style={{ fontWeight: '500' }}>{result}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" style={{ background: '#EBE6DB' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '96px 32px', display: 'flex', flexWrap: 'wrap', gap: '40px 64px' }}>
          <div style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h2 style={{ margin: '0', fontFamily: SERIF, fontWeight: '400', fontSize: '36px', letterSpacing: '-0.015em' }}>{c.services.title}</h2>
            <p style={{ margin: '0', color: '#55504A', fontSize: '15px' }}>{c.services.text}</p>
            <a href={routes.ai} style={{ fontSize: '15px', textUnderlineOffset: '4px', alignSelf: 'flex-start' }}>{c.services.aiLink}</a>
          </div>
          <ul style={{ flex: '999 1 600px', minWidth: '0', margin: '0', padding: '0', listStyle: 'none', display: 'flex', flexDirection: 'column' }}>
            {c.services.items.map((item, i) => (
              <li key={item.title} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 32px', padding: '24px 0', borderTop: i === 0 ? '1px solid #1E1B16' : '1px solid #C9C2B4', borderBottom: i === c.services.items.length - 1 ? '1px solid #C9C2B4' : undefined }}>
                <span style={{ flex: '1 1 220px', fontFamily: SERIF, fontSize: '23px' }}>
                  {item.page ? <a href={routes[item.page]} style={{ textDecoration: 'none' }}>{item.title}</a> : item.title}
                </span>
                <span style={{ flex: '2 1 320px', color: '#3C3832' }}>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="integration" style={{ maxWidth: '1200px', margin: '0 auto', padding: '104px 32px 96px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 64px', marginBottom: '48px' }}>
          <p style={{ ...LABEL, flex: '1 1 220px', margin: '0' }}>{c.integration.label}</p>
          <div style={{ flex: '999 1 600px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2 style={H2}>{c.integration.title}</h2>
            <p style={{ margin: '0', fontSize: '19px', color: '#3C3832', maxWidth: '640px' }}>{c.integration.text}</p>
          </div>
        </div>
        <figure aria-label={c.integration.aria} style={{ margin: '0', borderTop: '1px solid #1E1B16', borderBottom: '1px solid #1E1B16', padding: '32px 0', display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center' }}>
          <div style={{ flex: '1 1 280px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {c.integration.sources.map((source) => (
              <span key={source} style={{ border: '1px solid #1E1B16', background: '#FBF9F4', padding: '10px 14px' }}>{source}</span>
            ))}
          </div>
          <span aria-hidden="true" style={{ flex: '0 1 72px', minWidth: '48px', height: '1px', background: '#1E1B16', position: 'relative' }}><span style={{ position: 'absolute', top: '-3px', width: '7px', height: '7px', borderRadius: '50%', background: accent, animation: 'nb-travel 2.2s linear infinite' }}></span></span>
          <div style={{ flex: '1 1 240px', background: accent, color: '#FFFFFF', padding: '28px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{c.integration.hubLabel}</span>
            <span style={{ fontFamily: SERIF, fontSize: '26px', lineHeight: '1.25' }}>{c.integration.hubTitle}</span>
          </div>
          <span aria-hidden="true" style={{ flex: '0 1 72px', minWidth: '48px', height: '1px', background: '#1E1B16', position: 'relative' }}><span style={{ position: 'absolute', top: '-3px', width: '7px', height: '7px', borderRadius: '50%', background: accent, animation: 'nb-travel 2.2s linear 1.1s infinite' }}></span></span>
          <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {c.integration.outcomes.map((outcome) => (
              <span key={outcome} style={{ borderBottom: '1px solid #C9C2B4', paddingBottom: '8px' }}>{outcome}</span>
            ))}
          </div>
        </figure>
      </section>

      <section id="training" style={{ background: '#1E1B16', color: '#F4F1EA' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '104px 32px', display: 'flex', flexWrap: 'wrap', gap: '48px 64px' }}>
          <div style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p style={{ ...LABEL, margin: '0', color: '#BDB6A8' }}>{c.training.label}</p>
            <h2 style={{ margin: '0', fontFamily: SERIF, fontWeight: '400', fontSize: 'clamp(32px, 3.6vw, 50px)', lineHeight: '1.1', letterSpacing: '-0.02em', textWrap: 'balance' }}>{c.training.title}</h2>
            <p style={{ margin: '0', color: '#D6D0C4', maxWidth: '520px' }}>{c.training.text}</p>
            <a href={routes.training} style={{ color: '#F4F1EA', textUnderlineOffset: '4px', alignSelf: 'flex-start' }}>{c.training.link}</a>
          </div>
          <div style={{ flex: '1 1 420px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: '32px 28px' }}>
            {c.training.items.map((item, i) => (
              <div key={item.title} style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid #F4F1EA', paddingTop: '16px' }}><span style={{ fontFamily: SERIF, fontSize: '40px', lineHeight: '1', color: '#E3B9AE' }}>{i + 1}</span><span style={{ fontSize: '19px', fontWeight: '500' }}>{item.title}</span><span style={{ color: '#D6D0C4', fontSize: '15px' }}>{item.text}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section id="method" style={{ maxWidth: '1200px', margin: '0 auto', padding: '104px 32px 96px' }}>
        <p style={{ ...LABEL, margin: '0 0 48px' }}>{c.method.label}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: '48px 40px' }}>
          {c.method.steps.map((step, i) => {
            // Step 1 is a plain "1". Steps 2 to 4 count up when the roadmap line reaches them.
            const number = i === 0
              ? <span style={{ fontFamily: SERIF, fontSize: '64px', lineHeight: '1', color: accent }}>1</span>
              : <CountNumber n={(i + 1) as 2 | 3 | 4} color={accent} />;
            return (
              <div key={step.title} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {i < 3
                  ? <div className="nb-step-head">{number}<span className="nb-path" aria-hidden="true"><span className={`nb-path-fill nb-seg-${i + 1}`} style={{ background: accent }}><span className="nb-path-dot" style={{ background: accent }} /></span></span></div>
                  : number}
                <h3 style={{ margin: '0', fontFamily: SERIF, fontWeight: '500', fontSize: '24px', lineHeight: '1.25' }}>{step.title}</h3>
                <p style={{ margin: '0', color: '#3C3832' }}>{step.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="case" style={{ borderTop: '1px solid #1E1B16' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '104px 32px 96px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px 64px', marginBottom: '56px' }}>
            <p style={{ ...LABEL, flex: '1 1 220px', margin: '0' }}>{c.caseStudy.label}</p>
            <div style={{ flex: '999 1 600px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h2 style={H2}>{c.caseStudy.title}</h2>
              <p style={{ margin: '0', fontSize: '19px', color: '#3C3832', maxWidth: '640px' }}>{c.caseStudy.text}</p>
            </div>
          </div>
          <figure aria-label={c.caseStudy.aria} style={{ margin: testimonial ? '0 0 64px' : '0', borderTop: '1px solid #1E1B16', borderBottom: '1px solid #1E1B16', padding: '32px 0' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'stretch' }}>
              {c.caseStudy.flow.map((stage, i) => {
                const last = i === c.caseStudy.flow.length - 1;
                return (
                  <div key={stage.title} style={{ flex: '1 1 150px', border: `1px solid ${last ? accent : '#1E1B16'}`, background: last ? accent : '#FBF9F4', color: last ? '#FFFFFF' : undefined, padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}><span style={{ fontSize: '13px', color: last ? undefined : '#55504A' }}>{stage.tag}</span><span style={{ fontWeight: '500' }}>{stage.title}</span></div>
                );
              })}
            </div>
            <figcaption style={{ marginTop: '16px', fontSize: '14px', color: '#55504A' }}>{c.caseStudy.caption}</figcaption>
          </figure>
          {testimonial && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px 64px' }}>
              <blockquote style={{ flex: '999 1 560px', minWidth: '0', margin: '0', fontFamily: SERIF, fontSize: 'clamp(24px, 2.4vw, 32px)', lineHeight: '1.35' }}>{testimonial.quote}<footer style={{ marginTop: '20px', fontFamily: "'Golos Text', Arial, sans-serif", fontSize: '15px', color: '#55504A' }}>{testimonial.author}</footer></blockquote>
              <dl style={{ flex: '1 1 260px', minWidth: '0', margin: '0', display: 'flex', flexDirection: 'column' }}>
                {testimonial.figures.map((figure, i) => (
                  <div key={figure.label} style={{ padding: '14px 0', borderTop: i === 0 ? '1px solid #1E1B16' : '1px solid #C9C2B4', borderBottom: i === testimonial.figures.length - 1 ? '1px solid #C9C2B4' : undefined, display: 'flex', justifyContent: 'space-between', gap: '16px' }}><dt style={{ color: '#55504A' }}>{figure.label}</dt><dd style={{ margin: '0', fontWeight: '500' }}>{figure.value}</dd></div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>

      <section id="contact" style={{ background: '#EBE6DB', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: '0', backgroundImage: 'linear-gradient(#DDD6C7 1px, transparent 1px), linear-gradient(90deg, #DDD6C7 1px, transparent 1px)', backgroundSize: '32px 32px', WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 40%)', maskImage: 'linear-gradient(to bottom, transparent, #000 40%)' }}></div>
        <div style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto', padding: '112px 32px 104px', display: 'flex', flexWrap: 'wrap', gap: '40px 64px', alignItems: 'flex-end' }}>
          <h2 style={{ flex: '999 1 600px', minWidth: '0', margin: '0', fontFamily: SERIF, fontWeight: '400', fontSize: 'clamp(36px, 4.6vw, 68px)', lineHeight: '1.05', letterSpacing: '-0.025em' }}>{c.contact.title}</h2>
          <div style={{ flex: '1 1 280px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <p style={{ margin: '0', color: '#3C3832' }}>{c.contact.text}</p>
            <a href="mailto:office@getnimble.bg" data-consult style={{ textDecoration: 'none', background: accent, color: '#FFFFFF', padding: '16px 24px', fontWeight: '500', alignSelf: 'flex-start', minHeight: '24px', display: 'flex', alignItems: 'center' }}>{ui.cta}</a>
            <a href="mailto:office@getnimble.bg" style={{ fontSize: '15px', color: '#55504A' }}>office@getnimble.bg</a>
          </div>
        </div>
      </section>

      <SiteFooter lang={lang} />
      <ConsultDialog lang={lang} />
    </div>
  );
}
