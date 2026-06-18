import { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { initSiteMotion } from '../motion/initSiteMotion'

export default function SiteMotion({ children }) {
  const { i18n } = useTranslation()

  useLayoutEffect(() => {
    const root = document.querySelector('.motion-root')
    const cleanup = initSiteMotion(root)
    return cleanup
  }, [i18n.language])

  return children
}
