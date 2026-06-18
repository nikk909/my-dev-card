import { useTranslation } from 'react-i18next'
import { projectIds, projectMeta, projectGameMeta } from '../data/content'
import BorderGlow from './BorderGlow'
import MotionMedia from './motion/MotionMedia'
import MotionTitle from './motion/MotionTitle'
import { borderGlowCard, borderGlowCompact } from '../data/borderGlow'

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects" className="section">
      <header className="section-header">
        <MotionTitle>{t('sections.projects.title')}</MotionTitle>
      </header>

      <div className="project-list">
        {projectIds.map((id) => {
          const tags = t(`projects.${id}.tags`, { returnObjects: true })
          const gameMeta = projectGameMeta[id]
          const title = t(`projects.${id}.title`)
          const canPlay = Boolean(gameMeta?.playUrl)

          return (
            <BorderGlow key={id} {...borderGlowCard} className="project-card-glow">
              <article
                className={`project-card motion-card${gameMeta ? ' project-card--with-media' : ''}`}
              >
                {gameMeta && (
                  <MotionMedia className="project-media-glow-wrap">
                    <BorderGlow {...borderGlowCompact} className="project-media-glow border-glow-card--clip">
                      {canPlay ? (
                        <a
                          href={gameMeta.playUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-media-link"
                          aria-label={title}
                        >
                          <img
                            src={gameMeta.image}
                            alt={title}
                            className="project-media-image"
                            loading="lazy"
                          />
                        </a>
                      ) : (
                        <img
                          src={gameMeta.image}
                          alt={title}
                          className="project-media-image"
                          loading="lazy"
                        />
                      )}
                    </BorderGlow>
                  </MotionMedia>
                )}

                <div className="project-card-body">
                  <div className="project-card-header">
                    <div>
                      <p className="project-category">{t(`projects.${id}.category`)}</p>
                      <h3 className="project-title">{title}</h3>
                    </div>
                    <time className="project-period">{projectMeta[id].period}</time>
                  </div>
                  <p className="project-desc">{t(`projects.${id}.description`)}</p>
                  <div className="project-card-footer">
                    <div className="project-tags">
                      {tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {canPlay && (
                      <a
                        href={gameMeta.playUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link project-play-link"
                      >
                        <span>{t('projects.play')}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </BorderGlow>
          )
        })}
      </div>
    </section>
  )
}
