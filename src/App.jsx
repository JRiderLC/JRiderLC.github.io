import { useState } from 'react';
import { content, profile } from './data.js';

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="github-icon">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.2 14 3.6a13 13 0 0 0-7 0C3.5 1.2 2.3 1.5 2.3 1.5a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 .8 8.7c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProjectPreview({ type, text }) {
  if (type === 'market') {
    return (
      <div className="project-preview preview-market" aria-hidden="true">
        <div className="preview-browser"><i /><i /><i /><span>casamayor.store</span></div>
        <div className="market-content">
          <div className="market-nav"><b>casamayor<span>.</span></b><small>{text}</small><em>☰</em></div>
          <div className="market-hero"><div><small>FRESCO · LOCAL · CERCA</small><strong>Todo lo que<br />necesitas, aquí.</strong><label>Descubrir productos ↗</label></div><div className="market-food">🥑</div></div>
          <small className="preview-caption">{text}</small>
          <div className="market-products"><div><b>🥭</b><span>Frutas</span></div><div><b>🥖</b><span>Panadería</span></div><div><b>🥬</b><span>Vegetales</span></div></div>
        </div>
      </div>
    );
  }
  if (type === 'crochet') {
    return (
      <div className="project-preview preview-crochet" aria-hidden="true">
        <div className="preview-browser"><i /><i /><i /><span>crochetconkalis.com</span></div>
        <div className="crochet-content">
          <div className="crochet-nav"><b>kalis<span>✳</span></b><small>SHOP　 ABOUT　 CONTACT</small><em>♡</em></div>
          <div className="crochet-hero"><div><small>MADE WITH LOVE</small><strong>Pieces made<br />to be yours.</strong><label>EXPLORE COLLECTION</label></div><div className="crochet-art"><span>✳</span><b>hand<br />made</b></div></div>
          <div className="crochet-bottom"><span>NEW COLLECTION</span><span>01 — 06</span></div>
        </div>
      </div>
    );
  }
  return (
    <div className="project-preview preview-dashboard" aria-hidden="true">
      <div className="preview-browser"><i /><i /><i /><span>business-manager.app</span></div>
      <div className="dashboard-content">
        <aside><b>BM.</b><span>◫</span><span>▤</span><span>◉</span><span>⚙</span></aside>
        <div className="dashboard-main"><small>{text}</small><strong>Good morning, Jorge</strong><div className="dashboard-stats"><div><small>Customers</small><b>248</b></div><div><small>Orders</small><b>86</b></div><div><small>Products</small><b>124</b></div></div><div className="dashboard-chart"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><div className="dashboard-lines"><i /><i /><i /></div></div>
      </div>
    </div>
  );
}

function ProjectCard({ type, title, description, features, href, codeLabel, status, statusLabel, previewText }) {
  return (
    <article className={`project-card ${status ? 'project-upcoming' : ''}`}>
      <ProjectPreview type={type} text={previewText} />
      <div className="project-card-body">
        <div className="project-card-top"><span className="project-type">{type === 'market' ? 'E-COMMERCE' : type === 'crochet' ? 'ONLINE STORE' : 'FULL-STACK APP'}</span>{status && <span className="status-pill"><i />{statusLabel}</span>}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-features">{features.map((feature) => <span key={feature}>{feature}</span>)}</div>
        {href ? (
          <a className="text-link" href={href} target="_blank" rel="noreferrer">{codeLabel}<ArrowIcon diagonal /></a>
        ) : (
          <span className="text-link text-link-muted">{statusLabel}</span>
        )}
      </div>
    </article>
  );
}

function App() {
  const [language, setLanguage] = useState('es');
  const t = content[language];

  const projects = [
    {
      type: 'market',
      title: t.projects.firstTitle,
      description: t.projects.firstDescription,
      features: [t.projects.firstFeature1, t.projects.firstFeature2, t.projects.firstFeature3],
      href: 'https://github.com/JRiderLC/casamayor-arcadi',
      previewText: t.projects.visualStore,
    },
    {
      type: 'crochet',
      title: t.projects.secondTitle,
      description: t.projects.secondDescription,
      features: [t.projects.secondFeature1, t.projects.secondFeature2, t.projects.secondFeature3],
      href: 'https://github.com/JRiderLC/crochet-con-kalis',
      previewText: t.projects.visualHandmade,
    },
    {
      type: 'dashboard',
      title: t.projects.thirdTitle,
      description: t.projects.thirdDescription,
      features: ['React', 'Node.js', 'PostgreSQL'],
      status: true,
      statusLabel: t.projects.comingSoon,
      previewText: t.projects.visualRevenue,
    },
  ];

  return (
    <div className="site-shell" id="top">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Jorge Rider — inicio"><span className="brand-mark">JR<span>.</span></span><span className="brand-name">JORGE RIDER<small>FULL-STACK DEVELOPER</small></span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">{t.nav.about}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#stack">{t.nav.stack}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <button className="language-button" type="button" onClick={() => setLanguage(language === 'es' ? 'en' : 'es')} aria-label={t.nav.language} aria-pressed={language === 'en'}><span className={language === 'es' ? 'selected' : ''}>ES</span><i /> <span className={language === 'en' ? 'selected' : ''}>EN</span></button>
      </header>

      <main>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" />{t.hero.eyebrow}</div>
            <p className="hero-greeting">{t.hero.greeting} <strong>Jorge.</strong></p>
            <h1 id="hero-title">{t.hero.line1}<br /><span>{t.hero.line2}</span><br />{t.hero.line3}</h1>
            <p className="hero-description">{t.hero.description}</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">{t.hero.primary}<ArrowIcon /></a><a className="button button-quiet" href="#about">{t.hero.secondary}<ArrowIcon diagonal /></a></div>
            <div className="hero-location"><span className="location-pin">⌖</span>{t.hero.location}<span className="location-divider" /> <span className="language-note">ES / EN</span></div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="hero-code-card">
              <div className="code-card-header"><div className="window-dots"><i /><i /><i /></div><span>{t.hero.codeLabel}</span><b>JS</b></div>
              <div className="code-lines"><p><span className="code-purple">const</span> <span className="code-blue">solution</span> <span className="code-muted">=</span> {'{'}</p><p className="indent"><span className="code-green">design</span>: <span className="code-yellow">'{language === 'es' ? 'claro y funcional' : 'clear and useful'}'</span>,</p><p className="indent"><span className="code-green">code</span>: <span className="code-yellow">'{language === 'es' ? 'limpio y mantenible' : 'clean and maintainable'}'</span>,</p><p className="indent"><span className="code-green">goal</span>: <span className="code-yellow">'{language === 'es' ? 'resolver problemas reales' : 'solve real problems'}'</span></p><p>{'}'};</p></div>
              <div className="code-card-footer"><span><i /> {t.hero.cardTitle}</span><small>01 / 03</small></div>
            </div>
            <div className="floating-chip chip-top"><span>✳</span> {t.hero.cardTag1}</div>
            <div className="floating-chip chip-bottom"><span>⌘</span> {t.hero.cardTag2} <i /> {t.hero.cardTag3}</div>
            <div className="visual-caption"><span>01</span><p>{t.hero.cardText}</p></div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-main"><SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} /><p>{t.about.paragraph1}</p><p>{t.about.paragraph2}</p><div className="about-note"><span className="note-symbol">✳</span><div><strong>{t.about.noteTitle}</strong><p>{t.about.noteText}</p></div></div></div>
          <div className="about-facts"><div className="fact-card"><span>01</span><small>{t.about.fact1}</small><strong>{t.about.fact1Value}</strong></div><div className="fact-card"><span>02</span><small>{t.about.fact2}</small><strong>{t.about.fact2Value}</strong></div><div className="fact-card"><span>03</span><small>{t.about.fact3}</small><strong>{t.about.fact3Value}</strong></div></div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} description={t.projects.description} />
          <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.title} {...project} codeLabel={t.projects.code} />)}</div>
        </section>

        <section className="stack-section section-wrap" id="stack">
          <SectionHeading eyebrow={t.stack.eyebrow} title={t.stack.title} description={t.stack.description} />
          <div className="stack-grid">
            <div className="stack-card"><div className="stack-card-heading"><span className="stack-number">01</span><h3>{t.stack.frontend}</h3></div><div className="tech-list"><span>React</span><span>JavaScript</span><span>HTML5</span><span>CSS3</span><span>Responsive UI</span></div></div>
            <div className="stack-card"><div className="stack-card-heading"><span className="stack-number">02</span><h3>{t.stack.backend}</h3></div><div className="tech-list"><span>Node.js</span><span>Express</span><span>REST APIs</span><span>PostgreSQL</span><span>Prisma</span></div></div>
            <div className="stack-card"><div className="stack-card-heading"><span className="stack-number">03</span><h3>{t.stack.workflow}</h3></div><div className="tech-list"><span>Git</span><span>GitHub</span><span>VS Code</span><span>pnpm</span><span>DevTools</span></div></div>
          </div>
          <p className="stack-note"><span>✳</span>{t.stack.note}</p>
        </section>

        <section className="process-section section-wrap">
          <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />
          <div className="process-grid"><article><span className="process-index">01 /</span><h3>{t.process.step1Title}</h3><p>{t.process.step1Text}</p></article><article><span className="process-index">02 /</span><h3>{t.process.step2Title}</h3><p>{t.process.step2Text}</p></article><article><span className="process-index">03 /</span><h3>{t.process.step3Title}</h3><p>{t.process.step3Text}</p></article></div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel"><div className="contact-glow" /><div className="contact-content"><span className="eyebrow">{t.contact.eyebrow}</span><h2>{t.contact.title}</h2><p>{t.contact.description}</p><a className="button button-light" href={profile.github} target="_blank" rel="noreferrer"><GithubIcon />{t.contact.button}<ArrowIcon diagonal /></a><small>{t.contact.small}</small></div><div className="contact-decoration" aria-hidden="true"><span>JR</span><i>✳</i></div></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="footer-brand" href="#top">JR<span>.</span></a><div><strong>{profile.name}</strong><small>{t.footer.role} · {profile.location}</small></div><p>{t.footer.rights}</p><a className="footer-top" href="#top">{t.footer.top}</a></footer>
    </div>
  );
}

export default App;
