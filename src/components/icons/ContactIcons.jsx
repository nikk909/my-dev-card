const iconProps = {
  width: 13,
  height: 13,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export function MailIcon() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

export function PhoneIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6.5 4h3l1.5 5-2 1.5a11 11 0 0 0 5 5L15.5 14l5 1.5v3a2 2 0 0 1-2.1 2A16 16 0 0 1 4 6.1 2 2 0 0 1 6 4z" />
    </svg>
  )
}

export function LinkedInIcon() {
  return (
    <svg {...iconProps}>
      <path d="M6.5 9.5V18" />
      <path d="M6.5 6.5h.01" />
      <path d="M10 18v-5a2.5 2.5 0 0 1 5 0v5" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
    </svg>
  )
}

export function GitHubIcon() {
  return (
    <svg {...iconProps}>
      <path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-2.8c0-1.1.3-2.2 1-3a7.8 7.8 0 0 0-2.5-1.1 4.2 4.2 0 0 0 1-.8 3 3 0 0 0 .3-1.4c0-.7-.3-1.3-.8-1.7a5.5 5.5 0 0 0 4.7-2.7 3.9 3.9 0 0 0-1.8-.1 6.8 6.8 0 0 0-3.6 2.2 5.5 5.5 0 0 0-3.3 0A6.8 6.8 0 0 0 6.4 6.4a3.9 3.9 0 0 0-1.8.1 5.5 5.5 0 0 0 4.7 2.7c-.5.4-.8 1-.8 1.7 0 .5.1 1 .3 1.4a4.2 4.2 0 0 0 1 .8 7.8 7.8 0 0 0-2.5 1.1c.7.8 1 1.9 1 3V20" />
    </svg>
  )
}

export function ExternalLinkIcon() {
  return (
    <svg {...iconProps}>
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 14v5H5V5h5" />
    </svg>
  )
}

const linkIcons = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
}

export function getLinkIcon(label) {
  return linkIcons[label] ?? ExternalLinkIcon
}
