import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { awardIds, awardMeta } from '../data/content'
import { borderGlowCompact, borderGlowModal } from '../data/borderGlow'
import BorderGlow from './BorderGlow'
import MotionTitle from './motion/MotionTitle'
import { ExternalLinkIcon } from './icons/ContactIcons'

export default function Awards() {
  const { t } = useTranslation()
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="awards" className="section">
      <header className="section-header">
        <MotionTitle>{t('sections.awards.title')}</MotionTitle>
      </header>

      <div className="awards-list">
        {awardIds.map((id) => {
          const { period, image, filename } = awardMeta[id]
          const title = t(`awards.${id}.title`)
          const url = t(`awards.${id}.url`, { defaultValue: '' })

          return (
            <article key={id} className="award-card">
              <div className="award-body">
                <div className="award-period-row">
                  <time className="award-period">{period}</time>
                  <span className="award-term">
                    {t(`awards.${id}.term`)} · {t('awards.degreeLevel')}
                  </span>
                </div>
                <h3 className="item-title">
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link award-title-link"
                    >
                      <ExternalLinkIcon />
                      <span>{title}</span>
                    </a>
                  ) : (
                    title
                  )}
                </h3>
                <p className="item-org">{t(`awards.${id}.issuer`)}</p>
              </div>
              <BorderGlow {...borderGlowCompact} className="award-image-glow border-glow-card--clip">
                <button
                  type="button"
                  className="award-image-link"
                  onClick={() => setLightbox({ src: image, title, filename })}
                  aria-label={title}
                >
                  <img src={image} alt={title} className="award-image" loading="lazy" />
                </button>
              </BorderGlow>
            </article>
          )
        })}
      </div>

      {lightbox && (
        <div
          className="award-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <BorderGlow {...borderGlowModal} className="award-lightbox-glow border-glow-card--clip">
              <div className="award-lightbox-panel">
                <button
                  type="button"
                  className="award-lightbox-close"
                  onClick={() => setLightbox(null)}
                  aria-label={t('awards.close')}
                >
                  ×
                </button>
                <img
                  src={lightbox.src}
                  alt={lightbox.title}
                  className="award-lightbox-image"
                />
                <div className="award-lightbox-footer">
                  <p className="award-lightbox-caption">{lightbox.title}</p>
                  <div className="award-lightbox-actions">
                    <a
                      href={lightbox.src}
                      download={lightbox.filename}
                      className="text-link award-lightbox-download"
                    >
                      <span>{t('awards.download')}</span>
                    </a>
                    <button
                      type="button"
                      className="award-lightbox-dismiss"
                      onClick={() => setLightbox(null)}
                    >
                      {t('awards.close')}
                    </button>
                  </div>
                </div>
              </div>
            </BorderGlow>
          </div>
        </div>
      )}
    </section>
  )
}
