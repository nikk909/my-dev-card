import { useTranslation } from 'react-i18next'
import BorderGlow from './BorderGlow'
import { borderGlowPill } from '../data/borderGlow'

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh')
  }

  return (
    <div className="lang-switcher">
      <BorderGlow {...borderGlowPill} className="lang-switcher-glow">
        <button
          type="button"
          className="lang-switcher-btn"
          onClick={toggleLanguage}
          aria-label={`Switch to ${t('lang.switchTo')}`}
        >
          <span className="lang-switcher-current">{t('lang.current')}</span>
          <span className="lang-switcher-divider">/</span>
          <span className="lang-switcher-target">{t('lang.switchTo')}</span>
        </button>
      </BorderGlow>
    </div>
  )
}
