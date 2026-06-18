export default function MotionTitle({ children, className = '', hero = false }) {
  return (
    <h2
      className={`section-title motion-title ${className}`.trim()}
      data-motion-hero={hero ? 'title' : undefined}
      data-motion={hero ? undefined : 'section-title'}
    >
      <span className="motion-title__clip">
        <span className="motion-title__text">{children}</span>
      </span>
    </h2>
  )
}
