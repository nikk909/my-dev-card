import { useTranslation } from 'react-i18next'
import avatarImg from '../../data/picture/avatar.jpg'
import BorderGlow from './BorderGlow'
import MotionLine from './motion/MotionLine'
import MotionTitle from './motion/MotionTitle'
import { borderGlowPill } from '../data/borderGlow'

export default function Profile() {
  const { t } = useTranslation()
  const languages = t('profile.languages', { returnObjects: true })
  const summaryKeywords = t('profile.summaryKeywords', { returnObjects: true })

  return (
    <section id="profile" className="section">
      <div className="profile-hero">
        <div className="profile-hero-text">
          <MotionTitle hero>{t('sections.profile.title')}</MotionTitle>
          <MotionLine as="h3" className="profile-name" hero="name">
            {t('profile.name')}
          </MotionLine>
          <MotionLine as="p" className="profile-roles" hero="roles">
            {t('profile.roles')}
          </MotionLine>
          <MotionLine as="p" className="profile-location" hero="location">
            {t('profile.location')}
          </MotionLine>
        </div>
        <img
          src={avatarImg}
          alt={t('profile.name')}
          className="profile-avatar"
          data-motion-hero="avatar"
        />
      </div>

      <div className="profile-body">
        <div className="info-block" data-motion-hero="block">
          <h3 className="info-label">{t('profile.keywordsTitle')}</h3>
          <ul className="bio-keywords">
            {summaryKeywords.map((keyword) => (
              <li key={keyword}>
                <BorderGlow {...borderGlowPill} className="bio-keyword-glow">
                  <span className="bio-keyword">{keyword}</span>
                </BorderGlow>
              </li>
            ))}
          </ul>
        </div>

        <div className="info-block" data-motion-hero="block">
          <h3 className="info-label">{t('profile.expertise')}</h3>
          <p className="expertise-line">
            <span className="expertise-key">{t('profile.coreExpertiseLabel')}</span>{' '}
            {t('profile.coreExpertise')}
          </p>
          <p className="expertise-line">
            <span className="expertise-key">{t('profile.technicalSkillsLabel')}</span>{' '}
            {t('profile.technicalSkills')}
          </p>
        </div>

        <div className="info-block" data-motion-hero="block">
          <h3 className="info-label">{t('profile.languagesTitle')}</h3>
          <ul className="lang-list">
            {languages.map((lang) => (
              <li key={lang.name}>
                <BorderGlow {...borderGlowPill} className="lang-tag-glow">
                  <span className="lang-tag">
                    <span>{lang.name}</span>
                    <span className="lang-sep">·</span>
                    <span className="lang-level">{lang.level}</span>
                  </span>
                </BorderGlow>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
