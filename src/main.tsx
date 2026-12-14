import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SiGooglescholar } from 'react-icons/si'
import {
  FiCheck, FiChevronDown, FiCopy, FiFileText, FiLink, FiMail, FiMapPin,
  FiMenu, FiMoon, FiSun, FiX,
} from 'react-icons/fi'
import { LuBrainCircuit, LuMessagesSquare, LuPlane, LuScanText, LuShieldCheck } from 'react-icons/lu'
import { Artwork, Mesh } from './Artwork'
import { education, employers, filters, profile, projects, publications, talks } from './data'
import type { Filter, Publication } from './data'
import './style.css'

const experiencePage = location.pathname.endsWith('/experience.html')
const sections = ['about', 'publications', 'talks', 'projects']
const nav = [
  ['about', 'About'],
  ['publications', 'Publications'],
  ['talks', 'Talks'],
  ['projects', 'Selected Projects'],
  ['experience', 'Previous Experience'],
]
const homeLink = (id: string) => (experiencePage ? './#' : '#') + id

function Header() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(experiencePage ? 'experience' : 'about')
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (experiencePage) return
    const sync = () => {
      const visible = sections.filter(id => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 140)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      setActive(atEnd ? 'projects' : visible.at(-1) ?? 'about')
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])
  function changeTheme() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setDark(!dark)
    try { localStorage.setItem('theme', next) } catch { /* use the in-memory choice */ }
  }
  return <header onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); menu.current?.focus() }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <div className="wrap bar">
      <a className="brand" href={homeLink('about')} onClick={() => setOpen(false)}>Daniel Sadig<span>.</span></a>
      <nav aria-label="Main" id="navigation" className={open ? 'expanded' : ''}>
        {nav.map(([id,label]) => <a key={id}
          href={id === 'experience' ? './experience.html' : homeLink(id)}
          aria-current={id === active ? (experiencePage ? 'page' : 'location') : undefined}
          onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <button className="circle theme" onClick={changeTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
        {dark ? <FiSun /> : <FiMoon />}
      </button>
      <button ref={menu} className="circle menu" onClick={() => setOpen(!open)} aria-expanded={open}
        aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <FiX/> : <FiMenu/>}</button>
    </div>
  </header>
}

function Education({ className }: { className: string }) {
  return <div className={className}>
    <h2>Education</h2>
    {education.map(item => <div key={item.degree} className="edu-item">
      <div className="edu-degree">{item.degree}</div>
      <div className="edu-school">{item.school}</div>
      <div className="edu-years">{item.years}</div>
      {item.notes.map(note => <div key={note} className="edu-note">{note}</div>)}
    </div>)}
  </div>
}

function About() {
  return <section id="about" className="intro" aria-labelledby="name">
    <div className="wrap intro-inner">
      <div className="greeting">
        <h1 id="name">Hi, I’m <span>Daniel Sadig.</span></h1>
        <p className="role">Machine Learning Researcher &amp; Software Engineer</p>
      </div>
      <div className="portrait">
        <Mesh/>
        <img src="./images/daniel-sadig.jpg" alt="Daniel Sadig" width="118" height="256" fetchPriority="high" />
        <div className="location"><FiMapPin aria-hidden="true"/>Toronto, Canada</div>
        <Education className="education" />
      </div>
      <div className="bio">
        <p>I am a Research Assistant at the <a href={profile.lab}>Trustworthy AI Research Lab (TAILab)</a> at <a href="https://www.torontomu.ca/">Toronto Metropolitan University</a>.
          My research focuses on making machine learning systems more trustworthy, with an emphasis on robust training and verification of vision models, Vision Transformers (ViT), Large Language Models (LLMs) and AI agents.</p>
        <p>I received my MASc in Software Engineering from TMU in 2026, where I also helped teach Secure Machine Learning. Previously, I developed software at Rogers and RBC.</p>
        <div className="contacts">
          <a className="primary" href={profile.resume} target="_blank" rel="noreferrer"><FiFileText/>Résumé</a>
          <a href={'mailto:' + profile.email} title={profile.email}><FiMail/>Email</a>
          <a href={profile.scholar}><SiGooglescholar className="scholar"/>Google Scholar</a>
          <a href={profile.github}><FaGithub/>GitHub</a>
          <a href={profile.linkedin}><FaLinkedin className="linkedin"/>LinkedIn</a>
        </div>
      </div>
      <Education className="education mobile" />
    </div>
  </section>
}

function Citation({ text, close }: { text: string; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [feedback, setFeedback] = useState('')
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setFeedback('Copied')
    } catch {
      setFeedback('Select the citation above and copy it manually.')
    }
  }
  return <dialog ref={dialog} aria-labelledby="cite-title" onCancel={close}
    onClick={event => { if (event.target === dialog.current) close() }}>
    <div className="dialog-body">
      <div className="row">
        <h3 id="cite-title">BibTeX citation</h3>
        <button className="circle" aria-label="Close citation" onClick={close}><FiX/></button>
      </div>
      <pre>{text}</pre>
      <button className="primary" onClick={copy}>{feedback === 'Copied' ? <FiCheck/> : <FiCopy/>}Copy BibTeX</button>
      <span className="feedback" aria-live="polite">{feedback}</span>
    </div>
  </dialog>
}

function Paper({ paper }: { paper: Publication }) {
  const [citing, setCiting] = useState(false)
  const [before, after] = paper.byline.split('Daniel Sadig')
  return <article id={paper.id} className="paper">
    <Artwork kind={paper.artwork}/>
    <div className="paper-body">
      <div className="venue">{paper.venue}</div>
      <h3><a href={paper.links[0].href}>{paper.title}</a></h3>
      <p className="byline">{before}<strong>Daniel Sadig</strong>{after}</p>
      <p>{paper.description}</p>
      <div className="actions">
        {paper.links.map(({label,href}) =>
          <a key={label} href={href}>
            {label === 'Code' ? <FaGithub/> : label === 'Workshop post' ? <FaLinkedin/> :
              label === 'Project details' ? <FiLink/> : <FiFileText/>}{label}
          </a>)}
        {paper.bibtex && <button onClick={() => setCiting(true)} aria-haspopup="dialog"><FiCopy/>Cite</button>}
      </div>
    </div>
    {citing && paper.bibtex && <Citation text={paper.bibtex} close={() => setCiting(false)} />}
  </article>
}

function Publications() {
  const [filter, setFilter] = useState<Filter>('All')
  const results = publications.filter(p => filter === 'All' || p.category === filter)
  return <section id="publications" className="section" aria-labelledby="publications-title">
    <div className="wrap">
      <div className="section-heading">
        <h2 id="publications-title">Publications</h2>
        <div className="rule" />
        <div role="group" aria-label="Filter publications" className="filters">
          {filters.map(option => <button key={option} aria-pressed={filter === option}
            onClick={() => setFilter(option)}>{option}</button>)}
        </div>
      </div>
      <div className="papers" aria-live="polite">
        {results.map(paper => <Paper key={paper.id} paper={paper}/>)}
      </div>
    </div>
  </section>
}

function Talks() {
  return <section id="talks" className="section" aria-labelledby="talks-title">
    <div className="wrap">
      <div className="section-heading"><h2 id="talks-title">Talks</h2><div className="rule"/></div>
      <div className="talks">
        {talks.map(talk => <article key={talk.id} id={talk.id} className={'talk' + (talk.image ? ' has-image' : '')}>
          {talk.image && <img src={talk.image.src} alt={talk.image.alt} loading="lazy" />}
          <div className="talk-body">
            <h3>{talk.title}</h3>
            <div className="venue">{talk.venue}</div>
            <div className="talk-details">{talk.details}</div>
            <p>{talk.text}</p>
            {talk.link && <div className="actions">
              <a href={talk.link.href}>{talk.link.label === 'Workshop post' ? <FaLinkedin/> : <FiFileText/>}{talk.link.label}</a>
            </div>}
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

const projectIcons =[LuPlane, LuBrainCircuit, LuShieldCheck, LuMessagesSquare, LuScanText]

function Projects() {
  const [selected, setSelected] = useState(location.hash.slice(1))
  useEffect(() => {
    function onHash() {
      if (location.hash.startsWith('#project-')) setSelected(location.hash.slice(1))
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return <section className="section" id="projects" aria-labelledby="projects-title">
    <div className="wrap">
      <div className="section-heading"><h2 id="projects-title">Selected Projects</h2><div className="rule"/></div>
      {projects.map((project, index) => {
        const id = 'project-' + project.id
        const Icon = projectIcons[index]
        const open = selected === id
        return <article key={id} id={id} className="project">
          <span className="project-icon"><Icon/></span>
          <div>
            <h3><button onClick={() => {
              if (location.hash.startsWith('#project-')) {
                history.replaceState(null, '', open ? '#projects' : '#' + id)
              }
              setSelected(open ? '' : id)
            }}
              aria-expanded={open} aria-controls={id+'-details'}>{project.title}<FiChevronDown/></button></h3>
            <p>{project.summary}</p>
            <div hidden={!open} id={id+'-details'}>
              <p>{project.details}</p>
              <div className="tools">{project.tools}</div>
            </div>
            {project.code && <a className="code" href={project.code}><FaGithub/>View code</a>}
          </div>
        </article>
      })}
    </div>
  </section>
}

function Experience() {
  return <div className="wrap experience">
    <div className="section-heading"><h1>Previous Experience</h1><div className="rule"/></div>
    {employers.map(employer => <section key={employer.name} className="employer">
      <div className="logo"><img src={'./images/' + employer.logo} alt=""/></div>
      <div>
        <h2>{employer.name}</h2>
        <div className="location"><FiMapPin/>{employer.location}</div>
        {employer.roles.map(role => <article key={role.title}>
          <div className="row">
            <h3>{role.title}</h3>
            {'period' in role && <span className="period">{role.period}</span>}
          </div>
          <p>{role.text}</p>
          <div className="tools">{role.tools}</div>
        </article>)}
      </div>
    </section>)}
  </div>
}

function App() {
  useEffect(() => {
    // Vite serves both pages as static HTML. Restore deep links once React has mounted.
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [])
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <Header/>
    <main id="main">{experiencePage ? <Experience/> : <><About/><Publications/><Talks/><Projects/></>}</main>
    <footer>
      <div className="wrap row">
        <span>© {new Date().getFullYear()} Daniel Sadig</span>
        <a href={'mailto:' + profile.email}><FiMail/>{profile.email}</a>
      </div>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
