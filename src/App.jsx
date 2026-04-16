import { useEffect, useState } from 'react'
import './App.css'
import heroPortrait from './assets/NEW-profile3-nobg-bnw.png'
import moodTrackerScreenshot from './assets/mood-tracker-screenshot.png'
import cybInventoryScreenshot from './assets/cyb-inventory-screenshot.png'
import movieAppScreenshot from './assets/movie-app-screenshot.png'

const education = [
  {
    school: 'Oro Christian Grace School',
    credential: 'Preschool to Senior High School',
    detail: 'Completed basic education',
  },
  {
    school: 'Xavier University',
    credential: 'Current college studies',
    detail: 'Present',
  },
]

const trainings = [
  'Boot.dev guided programming tracks',
  'picoCTF hands-on cybersecurity challenges',
  'Coursera technology learning courses',
  'Udemy self-paced technical courses',
  'DTI x Google Career Certification Program 2026',
]

const technicalSkills = [
  'Linux',
  'Python',
  'React',
  'JavaScript',
  'SQL',
  'Supabase',
  'Networking',
  'Pentesting practice',
]

const softSkills = [
  'Leadership',
  'Team coordination',
  'Creative direction',
  'Project ownership',
  'Documentation',
  'Problem-solving',
]

const leadership = [
  'Led the Crusader Publication and Crusader Yearbook videography team from 2022 to 2024.',
  'Served as Project Head for XUFD during work with Crusader Publication.',
  'Worked as Technical Head for Sibya 2023 under Crusader Publication.',
]

const certifications = [
  'Ongoing DTI x Google Career Certification Program 2026',
  'Continuous practical learning through Boot.dev, Coursera, and Udemy',
]

const projects = [
  {
    name: 'Mood Tracker',
    summary:
      'A cute mood tracker where users log how they feel and see it appear on a calendar.',
    contribution: 'I built the flow and UI feel.',
    stack: ['React', 'JavaScript', 'CSS', 'Calendar UI'],
    screenshot: moodTrackerScreenshot,
  },
  {
    name: 'CYB_Inventory',
    summary:
      'A web-based inventory for Crusader Yearbook with add, search, update, and delete features.',
    contribution: 'I handled the CRUD flow and structure.',
    stack: ['Web App', 'CRUD', 'Database Logic', 'Search'],
    screenshot: cybInventoryScreenshot,
  },
  {
    name: 'React Movie App',
    summary:
      'A movie app with search and favorites powered by an external API.',
    contribution: 'I worked on search, favorites, and UI.',
    stack: ['React', 'API Integration', 'State Management', 'UI Design'],
    screenshot: movieAppScreenshot,
  },
]

const contactItems = [
  {
    label: 'Email',
    value: 'francesryletan0623@gmail.com',
    href: 'mailto:francesryletan0623@gmail.com',
  },
  {
    label: 'XU Email',
    value: '202200245672@my.xu.edu.ph',
    href: 'mailto:202200245672@my.xu.edu.ph',
  },
  {
    label: 'Phone',
    value: '0927 457 8114',
    href: 'tel:09274578114',
  },
  {
    label: 'GitHub',
    value: 'github.com/Ryle-Tan',
    href: 'https://github.com/Ryle-Tan',
  },
  {
    label: 'Location',
    value: 'Gran Europa, Cagayan de Oro',
  },
]

function App() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0)
  const activeProject = projects[selectedProjectIndex]

  const scrollToPanel = (event, panelId) => {
    event.preventDefault()
    document
      .getElementById(panelId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const revealTargets = [...document.querySelectorAll('[data-reveal]')]

    revealTargets.forEach((target, index) => {
      target.style.setProperty('--reveal-delay', `${Math.min(index * 90, 320)}ms`)
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -10% 0px',
      },
    )

    revealTargets.forEach((target) => observer.observe(target))

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div className="page-shell">
      <main className="experience-stack">
        <section className="screen hero-screen" id="background">
          <div className="screen-shell hero-shell">
            <header className="hero-nav" aria-label="Primary">
              <a
                className="brand"
                href="#background"
                onClick={(event) => scrollToPanel(event, 'background')}
              >
                <span className="brand-mark" aria-hidden="true">
                  <span />
                </span>
                <span className="brand-copy">
                  <strong>Ryle Tan</strong>
                  <small>Online Resume</small>
                </span>
              </a>

              <nav className="nav-links">
                <a href="#education" onClick={(event) => scrollToPanel(event, 'education')}>
                  Education
                </a>
                <a href="#skills" onClick={(event) => scrollToPanel(event, 'skills')}>
                  Skills
                </a>
                <a href="#projects" onClick={(event) => scrollToPanel(event, 'projects')}>
                  Projects
                </a>
                <a href="#contact" onClick={(event) => scrollToPanel(event, 'contact')}>
                  Contact
                </a>
              </nav>
            </header>

            <div className="hero-layout">
              <aside className="hero-column hero-column-left" data-reveal>
                <p className="section-kicker">Personal Background</p>
                <p className="hero-side-copy">I build what I enjoy.</p>

                <ul className="hero-points">
                  <li>Xavier University student</li>
                  <li>React, Python, Linux, and Supabase</li>
                  <li>Mostly learning by making things just for fun</li>
                </ul>
              </aside>

              <div className="hero-visual" data-reveal>
                <div className="hero-halo" aria-hidden="true" />
                <div className="hero-gridlines" aria-hidden="true" />
                <img
                  src={heroPortrait}
                  alt="Black and white cutout portrait of Ryle Tan"
                  className="hero-portrait"
                />
              </div>

              <section className="hero-column hero-column-right" data-reveal>
                <p className="section-kicker">Personal Philosophy</p>
                <div className="hero-name-block">
                  <h1 className="hero-title">
                    Ryle <span className="hero-title-accent">Tan</span>
                  </h1>
                </div>
                <p className="hero-summary">
                  I&apos;m a university student who likes learning by getting my
                  hands on things, whether that means building with React,
                  exploring Linux distros, or experimenting with electronics and
                  robotics. I&apos;m most drawn to work that keeps me curious,
                  teaches me something new, and lets me create things I
                  genuinely enjoy making.
                </p>

                <div className="philosophy-note">
                  <span>Mindset</span>
                  <p>
                    Inspired by Linus Torvalds&apos; idea of building things
                    because they are genuinely interesting and fun to make.
                  </p>
                </div>

                <div className="hero-actions">
                  <a
                    className="primary-link"
                    href="#projects"
                    onClick={(event) => scrollToPanel(event, 'projects')}
                  >
                    View Projects
                  </a>
                  <a
                    className="secondary-link"
                    href="#contact"
                    onClick={(event) => scrollToPanel(event, 'contact')}
                  >
                    Contact Me
                  </a>
                </div>
              </section>
            </div>

            <div className="hero-footer" data-reveal>
              <span>Scroll down to continue</span>
              <a href="#education" onClick={(event) => scrollToPanel(event, 'education')}>
                Explore below
              </a>
            </div>
          </div>
        </section>

        <section className="screen resume-screen" id="education">
          <div className="screen-shell info-shell" data-mark="01" data-reveal>
            <article className="section-panel">
              <div className="section-heading">
                <p className="section-kicker">01 Education</p>
                <h2>Where I studied.</h2>
              </div>

              <div className="vertical-list">
                {education.map((item) => (
                  <div className="vertical-item" key={item.school}>
                    <span>{item.detail}</span>
                    <h3>{item.school}</h3>
                    <p>{item.credential}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="section-panel section-panel-split" id="training">
              <div className="section-heading">
                <p className="section-kicker">02 Trainings and Seminars</p>
                <h2>What I keep learning.</h2>
              </div>

              <ul className="detail-list">
                {trainings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="screen resume-screen" id="skills">
          <div className="screen-shell content-shell skills-shell" data-mark="03" data-reveal>
            <div className="section-header-wide">
              <p className="section-kicker">03 Skills and Certifications</p>
              <h2>What I work with.</h2>
            </div>

            <div className="skills-layout">
              <section className="skills-block">
                <h3>Technical Skills</h3>
                <div className="token-row">
                  {technicalSkills.map((item) => (
                    <span className="token" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </section>

              <section className="skills-block">
                <h3>Soft Skills and Leadership</h3>
                <div className="token-row token-row-tight">
                  {softSkills.map((item) => (
                    <span className="token" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <ul className="detail-list detail-list-tight">
                  {leadership.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>

              <section className="skills-block">
                <h3>Certifications and Ongoing Learning</h3>
                <ul className="detail-list detail-list-tight">
                  {certifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </section>

        <section className="screen resume-screen" id="projects">
          <div className="screen-shell content-shell project-shell" data-mark="04" data-reveal>
            <div className="section-header-wide">
              <p className="section-kicker">04 Project Involvement</p>
              <h2>Things I built.</h2>
            </div>

            <div className="project-stage">
              <div className="project-selector-grid">
                {projects.map((project, index) => (
                  <button
                    type="button"
                    className={`project-card ${selectedProjectIndex === index ? 'is-active' : ''}`}
                    key={project.name}
                    onClick={() => setSelectedProjectIndex(index)}
                  >
                    <span className="project-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                  </button>
                ))}
              </div>

              <article className="project-detail-panel">
                <p className="section-kicker">Selected Project</p>
                <div className="project-detail-header">
                  <h3>{activeProject.name}</h3>
                </div>
                <p className="project-detail-copy">{activeProject.summary}</p>
                <p className="project-detail-copy project-role">{activeProject.contribution}</p>
                <div className="token-row project-token-row">
                  {activeProject.stack.map((item) => (
                    <span className="token" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="project-preview">
                  <img
                    src={activeProject.screenshot}
                    alt={`${activeProject.name} project screenshot`}
                    className="project-preview-image"
                  />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="screen resume-screen" id="contact">
          <div className="screen-shell content-shell contact-shell" data-mark="05" data-reveal>
            <div className="contact-layout">
              <div className="contact-copy">
                <p className="section-kicker">05 Contact Details</p>
                <h2>Reach me here.</h2>
                <p className="contact-summary">Best reached by email or GitHub.</p>
              </div>

              <ul className="contact-list">
                {contactItems.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <strong>{item.value}</strong>
                  )}
                </li>
              ))}
            </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
