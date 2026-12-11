import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PlatformDrawing, ProjectDrawing } from './Drawings.jsx'
import { Icon, Toolkit } from './Icons.jsx'
import { copy } from './copy.js'
import { profiles } from './profile.js'
import Skills from './Skills.jsx'
import ConferencePhoto from './ConferencePhoto.jsx'
import Resume from './Resume.jsx'

const sections = ['home', 'projects', 'experience', 'skills', 'about-me', 'resume', 'contact']
const github = 'https://github.com/Jnavarr56'
const email = 'jnavarr56@gmail.com'
const socialLinks = [
  ['GitHub', github],
  ['LinkedIn', 'https://www.linkedin.com/in/jnavarr5/'],
  ['Instagram · @hooray4jorge', 'https://www.instagram.com/hooray4jorge/'],
  ['CodePen', 'https://codepen.io/jnavarr56'],
  ['AngelList', 'https://angel.co/u/jorge-navarro'],
]

function readLocation() {
  const url = new URL(window.location.href)
  const path = url.pathname.replace(/^\/|\/$/g, '')
  const section = path === 'conferences' ? 'about-me' : path
  return {
    section: sections.includes(section) ? section : 'home',
    lang: url.searchParams.get('lang') === 'es' ? 'es' : 'en',
    focus: path === 'conferences',
  }
}

function sectionUrl(section, lang) {
  return `/${section}?lang=${lang}`
}

function ExternalLink({ href, className, children }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">
    {children}<Icon name="upRight" size={15} />
  </a>
}

function Heading({ children, id }) {
  return <h2 className="section-heading" id={id}>{children}<span className="period" aria-hidden="true">.</span></h2>
}

function ProjectCard({ project, lang, labels }) {
  const dialog = useRef(null)
  return <article className="project-card">
    <div className="project-art"><ProjectDrawing kind={project.kind} lang={lang} /></div>
    <div className="project-copy">
      <span className="category mono">{project.category}</span>
      <h3>{project.title}</h3>
      <p>{project.summary}</p>
      <button className="text-link project-link" aria-haspopup="dialog" aria-label={`${labels.read} · ${project.title}`} onClick={() => dialog.current.showModal()}>
        {labels.read}<Icon name="right" size={16} />
      </button>
    </div>
    <dialog ref={dialog} aria-labelledby={`title-${project.kind}`} onClick={event => {
      if (event.target === dialog.current) dialog.current.close()
    }}>
      <div className="dialog-inner">
        <button className="icon-button dialog-close" aria-label={labels.close} onClick={() => dialog.current.close()}><Icon name="close" /></button>
        <div className="category mono">{project.category}</div>
        <h2 id={`title-${project.kind}`}>{project.title}</h2>
        <p>{project.summary}</p>
        {project.details.map(detail => <p key={detail}>{detail}</p>)}
        <ul className="tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        {project.links.length > 0 && <div className="project-resources">{project.links.map(link => <ExternalLink key={link.href} href={link.href} className="text-link">{link.label}</ExternalLink>)}</div>}
      </div>
    </dialog>
  </article>
}

function Career({ roles }) {
  return <div className="roles">{roles.map((role, i) => <details key={role.company} open={i === 0}>
    <summary>
      <span className="role-date mono">{role.period}</span>
      <span className="role-name"><strong>{role.company}</strong><span>{role.title}</span></span>
      <span className="role-toggle"><Icon name="plus" size={18} /></span>
    </summary>
    <div className="role-body">
      <ul className="role-highlights">
        {role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
      </ul>
      <ul className="tags">{role.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </div>
  </details>)}</div>
}

export default function App() {
  const [route, setRoute] = useState(readLocation)
  const [active, setActive] = useState(route.section)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const { lang } = route
  const labels = copy[lang]
  const profile = profiles[lang]

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    function restoreLocation() {
      setRoute(readLocation())
      setMenuOpen(false)
    }
    window.addEventListener('popstate', restoreLocation)
    return () => {
      window.removeEventListener('popstate', restoreLocation)
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.title = `Jorge Navarro — ${labels.role}`
    setActive(route.section)
    if (route.keepPosition) return
    const section = document.getElementById(route.section)
    if (route.section === 'home') window.scrollTo(0, 0)
    else section?.scrollIntoView({ block: 'start' })
    if (route.focus) section?.focus({ preventScroll: true })
  }, [route, labels.role, lang])

  useEffect(() => {
    let frame = 0
    function updateSection() {
      frame = 0
      const cutoff = window.innerHeight * 0.35
      const visible = sections.findLast(id => document.getElementById(id).getBoundingClientRect().top <= cutoff)
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atBottom ? 'contact' : visible || 'home')
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateSection)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  function navigate(event, section, nextLang = lang) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    const href = sectionUrl(section, nextLang)
    if (location.pathname + location.search !== href) window.history.pushState(null, '', href)
    setMenuOpen(false)
    setRoute({ section, lang: nextLang, keepPosition: nextLang !== lang, focus: nextLang === lang })
  }

  function linkProps(section) {
    return { href: sectionUrl(section, lang), onClick: event => navigate(event, section) }
  }

  return <>
    <a className="skip-link" href="#content">{labels.skip}</a>
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current.focus()
      }
    }}>
      <div className="wrap header-inner">
        <a className="brand" {...linkProps('home')}><span className="brand-mark"><Icon name="terminal" size={22} /></span>Jorge Navarro</a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} id="main-nav" aria-label={labels.nav}>
          {sections.slice(1, -1).map(id => <a key={id} {...linkProps(id)} aria-current={active === id ? 'location' : undefined}>{labels[id]}</a>)}
          <a className="mobile-contact" {...linkProps('contact')}>{labels.contact}<Icon name="upRight" size={14} /></a>
        </nav>
        <div className="header-actions">
          <div className="languages mono" role="group" aria-label={labels.language}>
            {['en', 'es'].map(code => <a key={code} lang={code} hrefLang={code} href={sectionUrl(active, code)} aria-label={code === 'en' ? 'English' : 'Español'} aria-current={lang === code ? 'true' : undefined}
              onClick={event => { if (code === lang) event.preventDefault(); else navigate(event, active, code) }}>{code.toUpperCase()}</a>)}
          </div>
          <a className="header-contact" {...linkProps('contact')}>{labels.contact}<Icon name="upRight" size={14} /></a>
          <button ref={menuButton} className="icon-button menu-button" aria-label={labels.menu} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} size={22} /></button>
        </div>
      </div>
    </header>
    <main id="content" tabIndex="-1">
      <section id="home" className="hero" aria-labelledby="name" tabIndex="-1">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow mono"><span aria-hidden="true" />{labels.role}</div>
            <h1 id="name">Jorge<br />Navarro<span className="period" aria-hidden="true">.</span></h1>
            <p className="intro">{labels.intro}</p>
            <div className="hero-actions">
              <a className="button primary" {...linkProps('projects')}>{labels.explore}<Icon name="down" size={16} /></a>
              <a className="button github" href={github} target="_blank" rel="noreferrer"><Icon name="github" size={17} />GitHub<Icon name="upRight" size={12} /></a>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="drawing-surface"><PlatformDrawing lang={lang} /></div>
            <figcaption className="mono"><span><Icon name="layers" size={13} />{labels.drawing}</span><span><Icon name="location" size={13} />{labels.location}</span></figcaption>
          </figure>
        </div>
        <Toolkit label={labels.toolkit} />
      </section>
      <section className="work light-section" id="projects" aria-labelledby="work-heading" tabIndex="-1">
        <div className="wrap">
          <div className="section-bar"><Heading id="work-heading">{labels.work}</Heading><ExternalLink href={github} className="text-link">{labels.github}</ExternalLink></div>
          <div className="project-grid">{profile.projects.map(project => <ProjectCard key={project.kind} project={project} lang={lang} labels={labels} />)}</div>
        </div>
      </section>
      <section className="experience light-section" id="experience" aria-labelledby="career-heading" tabIndex="-1">
        <div className="wrap split-section">
          <div>
            <Heading id="career-heading">{labels.career}</Heading>
            <a className="text-link resume-jump" {...linkProps('resume')}>{labels.readResume}<Icon name="down" size={15} /></a>
          </div>
          <Career roles={profile.roles} />
        </div>
      </section>
      <Skills lang={lang} />
      <section className="about light-section" id="about-me" aria-labelledby="about-heading" tabIndex="-1">
        <div className="wrap about-grid">
          <div>
            <Heading id="about-heading">{labels.about}</Heading>
            {profile.about.map(paragraph => <p className="about-copy" key={paragraph}>{paragraph}</p>)}
            <p className="about-copy">{labels.community}</p>
            <h3 className="interest-heading">{labels.outdoors}</h3>
            <p className="about-copy">{labels.mountains}</p>
            <p className="about-copy">{labels.hikingGoals}</p>
            <ExternalLink className="text-link trails-link" href="https://northeastultra8.com/">{labels.hikes}</ExternalLink>
          </div>
          <div>
            <div className="credentials"><h3>{labels.credentials}</h3><ul>{profile.credentials.map(item => <li key={item.title}><div><strong>{item.title}</strong><span>{item.issuer}</span></div><span className="mono">{item.date}</span></li>)}</ul></div>
            <ConferencePhoto year={2025} lang={lang} />
          </div>
        </div>
      </section>
      <Resume lang={lang} />
      <section className="contact" id="contact" aria-labelledby="contact-heading" tabIndex="-1">
        <div className="wrap contact-grid">
          <div>
            <Heading id="contact-heading">{labels.reach}</Heading>
            <p>{labels.contactLine}</p>
            <address className="contact-direct">
              <a className="email" href={`mailto:${email}`}>{email}<Icon name="upRight" size={21} /></a>
              <a className="phone" href="tel:+19176830901">+1 (917) 683-0901</a>
            </address>
            <ConferencePhoto year={2026} lang={lang} />
          </div>
          <div className="contact-links"><h3 className="mono">{labels.profiles}</h3>{socialLinks.map(([label, href]) => <ExternalLink key={href} href={href}>{label}</ExternalLink>)}</div>
        </div>
      </section>
    </main>
    <footer><div className="wrap"><span>© {new Date().getFullYear()} Jorge Navarro</span><a {...linkProps('home')}>{labels.back}<span aria-hidden="true">↑</span></a></div></footer>
  </>
}
