import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Sidebar from './components/Sidebar'
import LanguageSwitcher from './components/LanguageSwitcher'
import Profile from './components/Profile'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Awards from './components/Awards'
import SideRays from './components/SideRays'
import SiteMotion from './components/SiteMotion'
import { navItemIds } from './data/content'

function App() {
  const { t, i18n } = useTranslation()
  const [activeSection, setActiveSection] = useState('profile')

  useEffect(() => {
    const sections = navItemIds.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.5],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.title =
      i18n.language === 'zh'
        ? `${t('profile.name')} — 个人作品集`
        : `${t('profile.name')} — Portfolio`
  }, [i18n.language, t])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(id)
    }
  }

  return (
    <div className="app-shell">
      <div className="motion-curtain" aria-hidden="true" />
      <div className="app-background" aria-hidden="true">
        <SideRays
          speed={2.5}
          rayColor1="#FEE8A8"
          rayColor2="#FFDDB8"
          intensity={1.6}
          spread={2}
          origin="top-right"
          tilt={0}
          saturation={1.1}
          blend={0.75}
          falloff={1.6}
          opacity={0.72}
        />
      </div>
      <LanguageSwitcher />
      <span className="menu-bars" aria-hidden="true">
        <span />
        <span />
      </span>
      <div className="sidebar-zone" aria-label="Navigation">
        <Sidebar activeSection={activeSection} onNavigate={scrollToSection} />
      </div>
      <div className="app-frame">
        <SiteMotion>
          <main className="main-content motion-root">
            <Profile />
            <Experience />
            <Projects />
            <Education />
            <Awards />
            <footer className="site-footer">
              <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
              <a className="site-footer-blog" href={`${import.meta.env.BASE_URL}blog/index.html`}>
                {t('nav.blog')}
              </a>
            </footer>
          </main>
        </SiteMotion>
      </div>
    </div>
  )
}

export default App
