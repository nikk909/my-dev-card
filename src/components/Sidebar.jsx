import { useTranslation } from 'react-i18next'
import { navItemIds, profileMeta } from '../data/content'
import { borderGlowSidebar } from '../data/borderGlow'
import BorderGlow from './BorderGlow'
import { MailIcon, PhoneIcon, getLinkIcon } from './icons/ContactIcons'

export default function Sidebar({ activeSection, onNavigate }) {
  const { t } = useTranslation()

  return (
    <aside className="sidebar">
      <BorderGlow {...borderGlowSidebar} className="sidebar-glow">
        <div className="sidebar-inner">
          <nav className="sidebar-nav" aria-label="Primary">
            {navItemIds.map((id) => (
              <button
                key={id}
                type="button"
                className={`nav-link${activeSection === id ? ' is-active' : ''}`}
                onClick={() => onNavigate(id)}
              >
                {t(`nav.${id}`)}
              </button>
            ))}
            <a className="nav-link" href={`${import.meta.env.BASE_URL}blog/index.html`}>
              {t('nav.blog')}
            </a>
          </nav>

          <div className="sidebar-contact">
            <a href={`mailto:${profileMeta.email}`} className="text-link contact-item">
              <MailIcon />
              <span>{profileMeta.email}</span>
            </a>
            <a href={`tel:${profileMeta.phone.replace(/\s/g, '')}`} className="text-link contact-item">
              <PhoneIcon />
              <span>{profileMeta.phone}</span>
            </a>
            <div className="contact-links">
              {profileMeta.links.map((link) => {
                const Icon = getLinkIcon(link.label)
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link contact-link-btn"
                  >
                    <Icon />
                    <span>{link.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </BorderGlow>
    </aside>
  )
}
