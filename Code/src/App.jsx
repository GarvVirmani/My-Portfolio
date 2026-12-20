import {
  ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Braces, FileText,
  Github, Linkedin, Mail, MapPin, Search,
} from 'lucide-react'
import portrait from './assets/garv-virmani.jpg'
import { experience, projects, skills } from './portfolio'

const resumeUrl = import.meta.env.BASE_URL + 'Garv_Virmani_Resume.pdf'
const email = 'garvirmani77@gmail.com'
const github = 'https://github.com/GarvVirmani'
const linkedin = 'https://www.linkedin.com/in/garv-virmani'
const leetcode = 'https://leetcode.com/u/Garv_Virmani/'

function ExternalLink({ href, children, className, label }) {
  return (
    <a href={href} className={className} aria-label={label} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

function ProjectPreview({ preview }) {
  if (preview) {
    return (
      <div className="project-preview">
        <div className="preview-frame">
          <img src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} loading="lazy" />
        </div>
      </div>
    )
  }

  return (
    <div className="project-preview classifier-preview" role="img" aria-label="The classifier analyzes a news article with TF-IDF and logistic regression, and Gemini uses search to generate an explanation.">
      <div className="pipeline-input"><FileText size={17} aria-hidden="true" /> Article text</div>
      <div className="pipeline-branches" aria-hidden="true">
        <div><Braces size={16} /> TF-IDF classifier</div>
        <div><Search size={16} /> Gemini + Search</div>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Garv Virmani, home">Garv<span aria-hidden="true">.</span></a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="button button-small button-outline header-resume" href={resumeUrl} download>
            Resume <ArrowDownToLine size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main">
        <section className="masthead" id="top" aria-labelledby="hero-title">
          <div className="shell hero">
            <div className="hero-copy">
              <p className="role-label">Backend engineering &amp; applied AI</p>
              <h1 id="hero-title">Garv Virmani</h1>
              <p className="hero-summary">
                I build delivery systems, merchant voice workflows, and customer support automation at Magicpin.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={resumeUrl} download>
                  Download resume <ArrowDownToLine size={17} aria-hidden="true" />
                </a>
                <a className="button button-outline" href="#experience">
                  View experience <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-profiles">
                <ExternalLink href={github}><Github size={16} aria-hidden="true" /> GitHub</ExternalLink>
                <ExternalLink href={linkedin}><Linkedin size={16} aria-hidden="true" /> LinkedIn</ExternalLink>
              </div>
            </div>
            <div className="impact-panel">
              <div className="impact-profile">
                <div className="portrait">
                  <img src={portrait} width="360" height="360" alt="Garv Virmani" fetchPriority="high" />
                </div>
                <div>
                  <p className="impact-role">Software Development Engineer I</p>
                  <p className="impact-location">Magicpin <span aria-hidden="true">·</span> <MapPin size={13} aria-hidden="true" /> Delhi, India</p>
                </div>
              </div>
              <dl className="results" aria-label="Results at Magicpin">
                <div className="result-main"><dt>Reduction in customer support LLM costs</dt><dd>75%</dd></div>
                <div><dt>Lower daily LLM spend</dt><dd>$60/day</dd></div>
                <div><dt>Customer satisfaction</dt><dd>2×</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="project-section" id="projects" aria-labelledby="projects-title">
          <div className="shell content-section">
            <div className="section-heading">
              <h2 id="projects-title">Selected projects</h2>
              <ExternalLink className="text-link" href={github}>More on GitHub</ExternalLink>
            </div>
            <div className="project-grid">
              {projects.map(({ name, type, summary, detail, stack, source, demo, preview, featured }) => (
                <article className={featured ? 'project project-featured' : 'project'} key={name}>
                  <ProjectPreview preview={preview} />
                  <div className="project-content">
                    <p className="project-type">{type}</p>
                    <h3>{name}</h3>
                    <p>{summary}</p>
                    <p>{detail}</p>
                    <ul className="project-stack" aria-label={name + ' technologies'}>
                      {stack.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    <div className="project-links">
                      <ExternalLink className="text-link" href={source} label={name + ' on GitHub'}>GitHub</ExternalLink>
                      {demo && <ExternalLink className="text-link" href={demo} label={name + ' live demo'}>Live demo</ExternalLink>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell content-section experience-section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Experience</h2>
          </div>
          <div className="experience-list">
            {experience.map(({ company, role, dates, details }) => (
              <article className="experience-row" key={company + role}>
                <div className="experience-meta">
                  <p className="company">{company}</p>
                  <p className="dates">{dates}</p>
                </div>
                <div>
                  <h3>{role}</h3>
                  <ul className="detail-list">
                    {details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="shell content-section credentials">
          <section aria-labelledby="skills-title">
            <h2 id="skills-title">Technical skills</h2>
            <dl className="skill-list">
              {skills.map(({ group, items }) => (
                <div key={group}><dt>{group}</dt><dd>{items}</dd></div>
              ))}
            </dl>
          </section>
          <section className="education" aria-labelledby="education-title">
            <h2 id="education-title">Education</h2>
            <h3>Maharaja Surajmal Institute of Technology</h3>
            <p>B.Tech. in Computer Science and Engineering</p>
            <p className="dates">2022–2026 · CGPA 9.52</p>
            <ul className="detail-list">
              <li>1st in MSIT Code Combat and 2nd in LeetWars</li>
              <li>Ranked 1,548th of 26,000+ in LeetCode Weekly Contest 443</li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="site-footer" id="contact">
        <div className="shell footer-inner">
          <div>
            <h2>Get in touch</h2>
            <a className="footer-email" href={'mailto:' + email}>
              <Mail size={18} aria-hidden="true" /> {email} <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-links" aria-label="Profiles">
            <ExternalLink href={github}><Github size={17} aria-hidden="true" /> GitHub</ExternalLink>
            <ExternalLink href={linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</ExternalLink>
            <ExternalLink href={leetcode}>LeetCode</ExternalLink>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
