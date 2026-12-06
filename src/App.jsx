import { useEffect, useState } from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import { MobileNav } from '@astryxdesign/core/MobileNav';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { noirTheme } from './theme/noir.js';
import content from './content.js';
import StackFigure from './StackFigure.jsx';

const BASE = import.meta.env.BASE_URL;
const EMAIL = 'gabriel1302cm@gmail.com';
const GITHUB = 'https://github.com/G4B0CM';
const LINKEDIN = 'https://www.linkedin.com/in/gabriel-calderon-matute-50bb422b5/';
const MORE_CERTS = 'https://drive.google.com/drive/folders/1Jz6BeVvQRxF56KxRJ4avgl22H--s7sdf?usp=sharing';
const CERTS = [
  ['Software Architecture & Design of Modern Large Scale Systems', 'Udemy, Jul 2025'],
  ['Design Thinking and Global Startup', 'KAIST on Coursera, May 2024', 'https://coursera.org/verify/E7F8CUNT6JSU'],
  ['Software Processes and Agile Practices', 'University of Alberta on Coursera, Nov 2022', 'https://coursera.org/verify/P47RGJWQGT7Q'],
];
const SECTIONS = ['experience', 'projects', 'skills', 'about', 'leadership', 'contact'];
const external = { target: '_blank', rel: 'noopener' };

const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* modo privado */ } };

const SUN = 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4';
const MOON = 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z';
const MENU = 'M4 7h16M4 12h16M4 17h16';
const icon = (d) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

function Project({ p, more, level: Title = 'h3' }) {
  return (
    <article className="row">
      <header><Title>{p.name}</Title><p className="muted">{p.role}</p></header>
      <div>
        <p>{p.problem}</p>
        {p.result && <p className="result">{p.result}</p>}
        <details>
          <summary>{more}</summary>
          <p>{p.did}</p>
          <p className="muted">{p.stack}</p>
        </details>
      </div>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [mode, setMode] = useState('dark');
  const [menu, setMenu] = useState(false);
  const t = content[lang];
  const [data, ...others] = t.proj.items;

  // Las preferencias se leen después de hidratar: el HTML prerenderizado es inglés y oscuro.
  useEffect(() => {
    if (load('lang') === 'es') setLang('es');
    if (load('theme') === 'light') setMode('light');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = mode;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.desc);
  }, [lang, mode, t]);

  const changeLang = (value) => { setLang(value); save('lang', value); };
  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    save('theme', next);
  };
  const link = (id) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{t.nav[id]}</a>;

  return (
    <Theme theme={noirTheme} mode={mode}>
      <div className="page">
        <a className="skip" href="#main">{t.skip}</a>

        <header className="site-header">
          <div className="wrap bar">
            <a href="#top" className="logo" aria-label={t.ui.home}>Gabriel<span className="logo-last">&nbsp;Calderón</span></a>
            <nav className="links" aria-label={t.ui.nav}>{SECTIONS.map(link)}</nav>
            <div className="actions">
              <SegmentedControl label={t.ui.lang} value={lang} onChange={changeLang} size="lg">
                <SegmentedControlItem value="en" label="EN" />
                <SegmentedControlItem value="es" label="ES" />
              </SegmentedControl>
              <IconButton size="lg" variant="ghost" label={mode === 'dark' ? t.ui.toLight : t.ui.toDark} icon={icon(mode === 'dark' ? MOON : SUN)} onClick={toggleMode} />
              <span className="menu-toggle">
                <IconButton size="lg" variant="ghost" label={t.ui.menu} icon={icon(MENU)} onClick={() => setMenu(true)} />
              </span>
            </div>
          </div>
          <MobileNav isOpen={menu} onOpenChange={setMenu} label={t.ui.nav}>
            <div className="drawer">{SECTIONS.map(link)}</div>
          </MobileNav>
        </header>

        <main id="main">
          <section className="wrap hero" id="top">
            <div className="hero-copy">
              <dl className="figures">
                <div className="lead-figure"><dt>{t.exp.detection}</dt><dd><s>36 h</s> <span>5 min</span></dd></div>
                <div><dt>{t.exp.hours}</dt><dd><span>112+ h</span><small>{t.exp.unit}</small></dd></div>
              </dl>
              <h1>Gabriel Calderón</h1>
              <p className="headline">{t.hero.headline[0]}<em>{t.hero.headline[1]}</em>{t.hero.headline[2]}</p>
              <p className="lede">{t.hero.sub}</p>
              <p className="hero-stack">{t.hero.stack}</p>
              <div className="ctas">
                <Button size="lg" variant="primary" label={t.hero.cta} href="#contact" />
                <a className="plain" href={LINKEDIN} {...external}>LinkedIn</a>
                <a className="plain" href={GITHUB} {...external}>GitHub</a>
              </div>
            </div>
            <StackFigure t={t.stack} />
          </section>

          <section className="wrap section" id="experience">
            <div>
              <h2>{t.exp.title}</h2>
              <h3>{t.exp.role}</h3>
              <p className="muted measure">{t.exp.org}</p>
              <table className="change">
                <thead><tr><th scope="col">{t.exp.before}</th><th scope="col">{t.exp.after}</th></tr></thead>
                <tbody>{t.exp.rows.map(([before, after]) => <tr key={before}><td>{before}</td><td>{after}</td></tr>)}</tbody>
              </table>
              <p className="muted">{t.exp.stack}</p>
              <div className="degree">
                <h3>{t.exp.degree}</h3>
                <p className="muted">{t.exp.school}</p>
                <p>{t.exp.grad}</p>
              </div>
            </div>
          </section>

          <section className="band section" id="projects">
            <div className="wrap">
              <h2>{t.proj.title}</h2>
              <Project p={data} more={t.proj.more} />
              <article className="row">
                <header><h3>{t.proj.oss.name}</h3><p className="muted">{t.proj.oss.role}</p></header>
                <div>
                  <p>{t.proj.oss.desc}</p>
                  <a className="plain" href={`${GITHUB}/FCORE-Project`} {...external}>{t.proj.oss.link}</a>
                </div>
              </article>
              <h3 className="group">{t.proj.other}</h3>
              {others.map((p) => <Project key={p.name} p={p} more={t.proj.more} level="h4" />)}
            </div>
          </section>

          <section className="wrap section" id="skills">
            <div>
              <h2>{t.skills.title}</h2>
              <dl className="facts wide">{t.skills.groups.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <div className="split even">
                <div>
                  <h3>{t.skills.awards}</h3>
                  <ul>{t.skills.awardList.map(([name, detail]) => <li key={name}><p>{name}</p><p className="muted">{detail}</p></li>)}</ul>
                </div>
                <div>
                  <h3>{t.skills.certs}</h3>
                  <ul>
                    {CERTS.map(([name, detail, url]) => (
                      <li key={name}>
                        <p>{url ? <a className="underlined" href={url} {...external}>{name}</a> : name}</p>
                        <p className="muted">{detail}</p>
                      </li>
                    ))}
                  </ul>
                  <a className="plain" href={MORE_CERTS} {...external}>{t.skills.moreCerts}</a>
                </div>
              </div>
            </div>
          </section>

          <section className="wrap section" id="about">
            <div className="split">
              <div>
                <h2>{t.about.title}</h2>
                <p className="measure">{t.about.p1}</p>
                <p className="muted measure">{t.about.p2}</p>
              </div>
              <div className="about-side">
                <img
                  src={`${BASE}static/img/gabriel-880.webp`}
                  srcSet={`${BASE}static/img/gabriel-480.webp 480w, ${BASE}static/img/gabriel-880.webp 880w`}
                  sizes="(min-width: 900px) 400px, 100vw"
                  width="880" height="1100" alt={t.hero.alt} loading="lazy"
                />
                <dl className="facts">{t.about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              </div>
            </div>
          </section>

          <section className="band section" id="leadership">
            <div className="wrap">
            <h2>{t.lead.title}</h2>
            {t.lead.items.map((item) => (
              <article className="row" key={item.role}>
                <header><h3>{item.role}</h3><p className="muted">{item.where}</p></header>
                <div>
                  <p>{item.desc}</p>
                  {item.hasBars && (
                    <div className="bars" role="group" aria-label={t.lead.survey}>
                      {t.lead.bars.map(([label, value]) => (
                        <div key={label}>
                          <span>{label}</span><span>{value}%</span>
                          <i aria-hidden="true"><b style={{ transform: `scaleX(${value / 100})` }} /></i>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
            </div>
          </section>

          <section className="wrap section contact" id="contact">
            <h2>{t.contact.title}</h2>
            <p className="lede">{t.contact.sub}</p>
            <div className="ctas">
              <Button size="lg" variant="primary" label={EMAIL} href={`mailto:${EMAIL}`} />
              <a className="plain" href={LINKEDIN} {...external}>LinkedIn</a>
            </div>
          </section>
        </main>

        <footer className="wrap site-footer">
          <p className="muted">© 2026 Gabriel Calderón. {t.footer}.</p>
          <p className="footer-links">
            <a className="plain" href={GITHUB} {...external}>GitHub</a>
            <a className="plain" href={LINKEDIN} {...external}>LinkedIn</a>
            <a className="plain" href={`mailto:${EMAIL}`}>Email</a>
          </p>
        </footer>
      </div>
    </Theme>
  );
}
