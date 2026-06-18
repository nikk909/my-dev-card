import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const EASE_SILK = 'expo.out'
const EASE_LUX = 'power4.out'
const EASE_DRIFT = 'power3.inOut'

const TITLE_FROM = {
  yPercent: 118,
  scaleY: 1.38,
  scaleX: 0.9,
  skewY: 5,
  opacity: 0,
  transformOrigin: '0% 100%',
}

const CARD_FROM = {
  y: 72,
  opacity: 0,
  scale: 0.94,
  transformOrigin: '50% 100%',
}

const MOTION_CLEAR_PROPS =
  'opacity,transform,scale,scaleX,scaleY,y,yPercent,skewY,visibility,clipPath'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function hasPlayedOpening() {
  try {
    return sessionStorage.getItem('site-motion-opening') === '1'
  } catch {
    return false
  }
}

function markOpeningPlayed() {
  try {
    sessionStorage.setItem('site-motion-opening', '1')
  } catch {
    /* ignore */
  }
}

function revealInstant(scope) {
  const curtain = document.querySelector('.motion-curtain')
  if (curtain) gsap.set(curtain, { display: 'none' })
  gsap.set(
    scope.querySelectorAll(
      '.motion-title__text, .motion-line__text, .motion-card, [data-motion-hero="block"], [data-motion-hero="avatar"]',
    ),
    { clearProps: MOTION_CLEAR_PROPS },
  )
}

let openingStarted = false

function resetMotionVisibility(scope) {
  const curtain = document.querySelector('.motion-curtain')
  if (curtain) gsap.set(curtain, { display: 'none', scaleY: 1 })

  gsap.set(
    scope.querySelectorAll(
      '.motion-title__text, .motion-line__text, .motion-card, [data-motion-hero="block"], [data-motion-hero="avatar"]',
    ),
    { clearProps: MOTION_CLEAR_PROPS },
  )
}

function buildOpeningTimeline(scope) {
  if (openingStarted) {
    resetMotionVisibility(scope)
    return null
  }
  openingStarted = true

  const curtain = scope.closest('.app-shell')?.querySelector('.motion-curtain') ?? document.querySelector('.motion-curtain')
  const heroTitle = scope.querySelector('[data-motion-hero="title"] .motion-title__text')
  const heroName = scope.querySelector('[data-motion-hero="name"] .motion-line__text')
  const heroRoles = scope.querySelector('[data-motion-hero="roles"] .motion-line__text')
  const heroLocation = scope.querySelector('[data-motion-hero="location"] .motion-line__text')
  const heroAvatar = scope.querySelector('[data-motion-hero="avatar"]')
  const heroBlocks = scope.querySelectorAll('[data-motion-hero="block"]')

  if (!curtain) return null

  gsap.set(curtain, { display: 'block', scaleY: 1, transformOrigin: '50% 0%' })
  if (heroTitle) gsap.set([heroTitle, heroName, heroRoles, heroLocation].filter(Boolean), TITLE_FROM)
  if (heroAvatar) {
    gsap.set(heroAvatar, {
      opacity: 0,
      scale: 1.18,
      transformOrigin: '50% 50%',
    })
  }
  if (heroBlocks.length) gsap.set(heroBlocks, { ...CARD_FROM, y: 48 })

  const tl = gsap.timeline({
    defaults: { ease: EASE_SILK },
    onComplete: markOpeningPlayed,
  })

  tl.to(curtain, {
    scaleY: 0,
    duration: 1.45,
    ease: EASE_DRIFT,
  })

  if (heroTitle) {
    tl.to(
      heroTitle,
      {
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        skewY: 0,
        opacity: 1,
        duration: 1.55,
      },
      0.42,
    )
  }

  if (heroName) {
    tl.to(
      heroName,
      {
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        skewY: 0,
        opacity: 1,
        duration: 1.35,
      },
      0.62,
    )
  }

  if (heroRoles) {
    tl.to(
      heroRoles,
      {
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        skewY: 0,
        opacity: 1,
        duration: 1.15,
      },
      0.82,
    )
  }

  if (heroLocation) {
    tl.to(
      heroLocation,
      {
        yPercent: 0,
        scaleY: 1,
        scaleX: 1,
        skewY: 0,
        opacity: 1,
        duration: 1.05,
      },
      0.94,
    )
  }

  if (heroAvatar) {
    tl.to(
      heroAvatar,
      {
        opacity: 1,
        scale: 1,
        duration: 1.35,
        ease: EASE_LUX,
      },
      0.72,
    )
  }

  if (heroBlocks.length) {
    tl.to(
      heroBlocks,
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.1,
        stagger: 0.14,
        ease: EASE_LUX,
      },
      1.02,
    )
  }

  tl.set(curtain, { display: 'none' })

  return tl
}

function buildSectionScrollAnimations(scope) {
  const sections = scope.querySelectorAll('.section:not(#profile)')

  sections.forEach((section) => {
    const title = section.querySelector('[data-motion="section-title"] .motion-title__text')
    const cards = section.querySelectorAll('.motion-card:not(.award-card)')
    const media = section.querySelectorAll('[data-motion="media"]')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 78%',
        once: true,
      },
    })

    if (title) {
      tl.from(
        title,
        {
          ...TITLE_FROM,
          duration: 1.65,
          ease: EASE_SILK,
          immediateRender: false,
        },
        0,
      )
    }

    if (cards.length) {
      tl.from(
        cards,
        {
          ...CARD_FROM,
          duration: 1.15,
          stagger: 0.16,
          ease: EASE_LUX,
          immediateRender: false,
        },
        title ? 0.42 : 0,
      )
    }

    media.forEach((item) => {
      const clip = item.querySelector('.motion-media__clip')
      const img = item.querySelector('img')

      if (clip) {
        tl.from(
          clip,
          {
            clipPath: 'inset(100% 0% 0% 0%)',
            scale: 1.1,
            transformOrigin: '50% 100%',
            duration: 1.45,
            ease: EASE_LUX,
            immediateRender: false,
          },
          title ? 0.55 : 0.2,
        )
      }

      if (img) {
        gsap.fromTo(
          img,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.4,
            },
          },
        )
      }
    })
  })
}

export function initSiteMotion(scope) {
  if (!scope) return () => {}

  if (prefersReducedMotion()) {
    revealInstant(scope)
    return () => {}
  }

  const ctx = gsap.context(() => {
    const playOpening = !hasPlayedOpening()

    if (!playOpening) {
      resetMotionVisibility(scope)
      openingStarted = true
    }

    if (playOpening) {
      buildOpeningTimeline(scope)
    }

    buildSectionScrollAnimations(scope)
    ScrollTrigger.refresh()
  }, scope)

  return () => {
    openingStarted = false
    ctx.revert()
  }
}
