import { useTranslation } from 'react-i18next'
import { ExternalLinkIcon } from './icons/ContactIcons'
import { educationIds, educationMeta } from '../data/content'
import MotionTitle from './motion/MotionTitle'

export default function Education() {
  const { t } = useTranslation()

  return (
    <section id="education" className="section">
      <header className="section-header">
        <MotionTitle>{t('sections.education.title')}</MotionTitle>
      </header>

      <div className="education-list">
        {educationIds.map((id) => {
          const note = t(`education.${id}.note`, { defaultValue: '' })
          return (
            <article key={id} className="education-card motion-card">
              <div className="education-period">
                <time>{educationMeta[id].period}</time>
              </div>
              <div className="education-body">
                <h3 className="item-title">{t(`education.${id}.degree`)}</h3>
                <p className="item-org">
                  <a
                    href={educationMeta[id].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link school-link"
                  >
                    <ExternalLinkIcon />
                    <span>{t(`education.${id}.school`)}</span>
                  </a>
                </p>
                <p className="education-meta">
                  {t(`education.${id}.location`)}
                  {note && <span className="education-note"> · {note}</span>}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
