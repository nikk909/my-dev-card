import { useTranslation } from 'react-i18next'
import { experienceIds } from '../data/content'
import MotionTitle from './motion/MotionTitle'

export default function Experience() {
  const { t } = useTranslation()

  return (
    <section id="experience" className="section">
      <header className="section-header">
        <MotionTitle>{t('sections.experience.title')}</MotionTitle>
      </header>

      <div className="timeline">
        {experienceIds.map((id, index) => {
          const highlights = t(`experiences.${id}.highlights`, { returnObjects: true })
          return (
            <article key={id} className="timeline-item motion-card">
              <div className="timeline-marker">
                <span className="timeline-dot" />
                {index < experienceIds.length - 1 && <span className="timeline-line" />}
              </div>

              <div className="timeline-body">
                <div className="timeline-meta">
                  <time>{t(`experiences.${id}.period`)}</time>
                  <span>{t(`experiences.${id}.location`)}</span>
                </div>
                <h3 className="item-title">{t(`experiences.${id}.role`)}</h3>
                <p className="item-org">{t(`experiences.${id}.company`)}</p>
                <ul className="item-highlights">
                  {highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
