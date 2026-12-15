import { StrictMode, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SiGooglescholar } from 'react-icons/si'
import {
  FiCheck, FiChevronDown, FiCopy, FiFileText, FiLink, FiMail, FiMapPin,
  FiMenu, FiMoon, FiSun, FiX,
} from 'react-icons/fi'
import { LuBrainCircuit, LuMessagesSquare, LuPlane, LuScanText, LuShieldCheck } from 'react-icons/lu'
import { Artwork, Mesh } from './Artwork'
import { attackRates, certifiedRadii, certifiedRates, education, headlineStats, employers, filters, profile, projects, publications, talks } from './data'
import type { Filter, Publication } from './data'
import './style.css'

const experiencePage = location.pathname.endsWith('/experience.html')
const cearPage = /\/papers\/cear\/?(index\.html)?$/.test(location.pathname)
// Pages in subfolders reach shared files through this prefix.
const base = cearPage ? '../../' : './'
const sections = ['about', 'publications', 'talks', 'projects']
const nav = [
  ['about', 'About'],
  ['publications', 'Publications'],
  ['talks', 'Talks'],
  ['projects', 'Selected Projects'],
  ['experience', 'Previous Experience'],
]
const homeLink = (id: string) => (experiencePage || cearPage ? base + '#' : '#') + id

function Header() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(experiencePage ? 'experience' : cearPage ? 'publications' : 'about')
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (experiencePage || cearPage) return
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
          href={id === 'experience' ? base + 'experience.html' : homeLink(id)}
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
      <div className="edu-degree">{item.degree}<span className="edu-school"> (TMU {item.end})</span></div>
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
        <p>I am a Research Assistant at the <a href={profile.lab}>Trustworthy AI Research Lab (TAILab)</a> at <a href="https://www.torontomu.ca/">Toronto Metropolitan University</a> (TMU).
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
              label === 'Project details' || label === 'Project page' ? <FiLink/> : <FiFileText/>}{label}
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

const cearPaper = publications.find(paper => paper.id === 'cear')!
const cearAuthors = [
  { name: 'Daniel Sadig', href: homeLink('about') },
  { name: 'Mohammadreza Maleki', href: 'https://mrezamaleki.github.io/' },
  { name: 'Hamed Karimi', href: 'https://hamedmx.github.io/' },
  { name: 'Reza Samavi', href: 'https://scholar.google.ca/citations?user=b-IpalkAAAAJ&hl=en' },
]

function BibBlock({ text }: { text: string }) {
  const [feedback, setFeedback] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setFeedback('Copied')
    } catch {
      setFeedback('Select the citation above and copy it manually.')
    }
  }
  return <>
    <pre>{text}</pre>
    <button className="primary" onClick={copy}>{feedback === 'Copied' ? <FiCheck/> : <FiCopy/>}Copy BibTeX</button>
    <span className="feedback" aria-live="polite">{feedback}</span>
  </>
}

function Figure({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  return <figure className="figure">
    <div className="figure-frame"><img src={base + 'images/' + src} alt={alt} loading="lazy" /></div>
    <figcaption>{children}</figcaption>
  </figure>
}

function CearPage() {
  const best = (row: (typeof attackRates)[number]) => Math.min(...row.values)
  return <div className="wrap">
    <article className="article">
      <a className="back" href={homeLink('publications')}>← All publications</a>
      <div className="article-head">
        <div className="venue">Canadian AI 2026</div>
        <h1>CEAR: Certified Ensemble Adversarial Robustness in DNNs</h1>
        <p className="lede">An ensemble defense that combines distillation, variable Gaussian augmentation and randomized smoothing, so that predictions carry an L2 robustness certificate.</p>
        <p className="authors">{cearAuthors.map(({ name, href }, index) => <span key={name}>
          <a href={href}>{name === 'Daniel Sadig' ? <strong>{name}</strong> : name}</a>{index < cearAuthors.length - 1 ? ', ' : ''}</span>)}</p>
        <div className="actions page-actions">
          {cearPaper.links.filter(link => link.label !== 'Project page').map(({ label, href }) =>
            <a key={label} href={href}>{label === 'Code' ? <FaGithub/> : <FiFileText/>}{label}</a>)}
          <a href="https://arxiv.org/abs/2606.01437"><FiFileText/>arXiv</a>
          <a href="#citation"><FiCopy/>Cite</a>
        </div>
        <nav className="anchors" aria-label="On this page">
          <a href="#overview">Overview</a><a href="#method">Method</a><a href="#guarantee">Guarantee</a>
          <a href="#results">Results</a><a href="#citation">Citation</a>
        </nav>
      </div>

      <section id="overview" aria-labelledby="overview-title">
        <h2 id="overview-title">Overview</h2>
        <p>A small, deliberate change to an input can change a neural network’s prediction. Empirical defenses improve robustness during training, but they carry no guarantee and can fail against adaptive attacks. Certified defenses such as randomized smoothing do provide a guarantee, but for a single network the certified accuracy falls quickly as the perturbation radius grows.</p>
        <p>CEAR combines the two. It trains an ensemble of diverse networks with empirical defenses and applies randomized smoothing to the ensemble. The objective is to certify predictions at larger radii than a single smoothed network or an existing smoothed ensemble, while making gradient-based attacks harder to mount.</p>
      </section>

      <section id="method" aria-labelledby="method-title">
        <h2 id="method-title">How CEAR works</h2>
        <h3>Training</h3>
        <Figure src="cear-training.svg" alt="Training diagram. A clean input goes to a teacher network that produces soft labels. The clean input also passes through Gaussian augmentation to give a perturbed input, which trains the student network to match the soft labels.">
          <strong>Training.</strong> A teacher trained on clean inputs produces soft labels. Each student learns to match them from Gaussian-augmented inputs.
        </Figure>
        <ul>
          <li>A teacher network is trained on clean inputs. Its outputs are softened with a temperature to give soft labels.</li>
          <li>Each student network trains on Gaussian-augmented inputs to match the teacher’s soft labels.</li>
          <li>Variable Gaussian augmentation gives each student its own noise level, drawn around a base level. This diversifies the ensemble.</li>
        </ul>
        <h3>Inference</h3>
        <Figure src="cear-inference.svg" alt="Inference diagram. A clean input receives added noise for gradient obfuscation, then passes to an ensemble of student networks 1 through M. An ensemble voting mechanism combines their outputs into the ensemble output.">
          <strong>Inference.</strong> Noise is added to the input, the ensemble’s students each predict, and a voting mechanism combines their outputs.
        </Figure>
        <ul>
          <li>Gaussian noise is added to the input, which obfuscates gradients and makes gradient-based attacks harder.</li>
          <li>Each student in the ensemble produces class probabilities.</li>
          <li>A voting mechanism combines them, either as the geometric median of the probability vectors or as a robust weighted vote that weights each student by its certified accuracy on held-out data.</li>
          <li>Randomized smoothing is applied to the ensemble as a whole.</li>
        </ul>
      </section>

      <section id="guarantee" aria-labelledby="guarantee-title">
        <h2 id="guarantee-title">What CEAR proves</h2>
        <p>CEAR extends randomized smoothing from a single classifier to an ensemble. The smoothed ensemble predicts the class that the ensemble returns most often when the input is perturbed with Gaussian noise. If that class is returned with sufficiently high probability, the prediction is certified: it does not change for any L2 perturbation up to a radius computed from those probabilities. When the margin is too small, the method abstains.</p>
        <p>The certificate follows the randomized smoothing analysis of Cohen et al. (2019), with the ensemble as the base classifier. The probabilities are estimated by sampling, so the guarantee holds with high probability at a chosen confidence level. A larger margin between the top class and the runner-up gives a larger certified radius.</p>
      </section>

      <section id="results" aria-labelledby="results-title">
        <h2 id="results-title">Certified accuracy</h2>
        <p>Certified accuracy is the fraction of test inputs that are classified correctly and certified at a given L2 radius. Across MNIST, CIFAR-10 and TinyImageNet, CEAR with robust weighted voting retains more certified accuracy at larger radii than a single smoothed network (RandSmooth) and a smoothed ensemble baseline (SWEEN).</p>
        <div className="stats">
          {headlineStats.map(stat => <div key={stat.setting} className="stat">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-setting">{stat.setting}</div>
            <div className="stat-compare">{stat.compare}</div>
          </div>)}
        </div>
        <div className="table-scroll">
          <table>
            <caption>Certified accuracy in percent on CIFAR-10 with σ = 1.0, by L2 radius R. Higher is better; the highest value in each column is in bold.</caption>
            <thead><tr><th scope="col">Method</th>{certifiedRadii.map(radius => <th key={radius} scope="col">R = {radius}</th>)}</tr></thead>
            <tbody>{certifiedRates.map(row => <tr key={row.method}>
              <th scope="row">{row.method}</th>
              {row.values.map((value, index) => {
                const top = Math.max(...certifiedRates.map(other => other.values[index]))
                return <td key={index}>{value === top ? <strong>{value}</strong> : value}</td>
              })}
            </tr>)}</tbody>
          </table>
        </div>
        <p className="note">CEAR⁻ is the variant without variable Gaussian augmentation. GM is the geometric median vote and RW the robust weighted vote. Values are from Table 1 of the paper, which also covers σ = 0.25 and 0.5. The paper’s ablation removes variable Gaussian augmentation only; the effects of the distillation temperature and of the ensemble size are not isolated.</p>

        <h3>What contributes</h3>
        <ul className="contributors">
          <li><strong>Ensemble.</strong> Every ensemble method in the table retains more certified accuracy than the single smoothed network at every radius, and the gap widens as the radius grows.</li>
          <li><strong>Temperature distillation.</strong> Each student learns from the soft labels of a teacher whose outputs are softened with a temperature, which is intended to smooth the students’ decision boundaries.</li>
          <li><strong>Variable Gaussian augmentation.</strong> Giving each student its own training noise level diversifies the ensemble. With robust weighted voting, it raises certified accuracy from 15% to 20% at R = 1.0 and from 4% to 8% at R = 2.0.</li>
          <li><strong>Robust weighted voting.</strong> Weighting each student by its certified accuracy on held-out data helps most at larger radii. With variable Gaussian augmentation, it reaches 15% at R = 1.5, against 12% for the geometric median.</li>
        </ul>

        <h2 id="attack-title" className="sub-h2">Attacker success rate</h2>
        <p>Under white-box attacks from AutoAttack (APGD-CE, APGD-DLR and FAB), CEAR also lowers the attacker’s success rate. On CIFAR-10 with an ℓ∞ budget of 0.03, the rate falls from 96.56% for RandSmooth and 60.10% for SWEEN to 46.00% for CEAR with robust weighted voting.</p>
        <div className="table-scroll">
          <table>
            <caption>Attacker success rate in percent. Lower is better; the lowest value in each row is in bold.</caption>
            <thead><tr><th scope="col">Dataset and budget</th><th scope="col">RandSmooth</th><th scope="col">SWEEN</th><th scope="col">CEAR⁻ (GM)</th><th scope="col">CEAR (RW)</th></tr></thead>
            <tbody>{attackRates.map(row => <tr key={row.setting}>
              <th scope="row">{row.setting}</th>
              {row.values.map((value, index) => <td key={index}>{value === best(row) ? <strong>{value.toFixed(2)}</strong> : value.toFixed(2)}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
        <p className="note">Values are from Table 3 of the paper. RandSmooth is a single network.</p>
      </section>

      <section id="citation" aria-labelledby="citation-title">
        <h2 id="citation-title">Citation</h2>
        <BibBlock text={cearPaper.bibtex!} />
      </section>
    </article>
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
    <main id="main">{experiencePage ? <Experience/> : cearPage ? <CearPage/> : <><About/><Publications/><Talks/><Projects/></>}</main>
    <footer>
      <div className="wrap row">
        <span>© {new Date().getFullYear()} Daniel Sadig</span>
        <a href={'mailto:' + profile.email}><FiMail/>{profile.email}</a>
      </div>
    </footer>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>)
