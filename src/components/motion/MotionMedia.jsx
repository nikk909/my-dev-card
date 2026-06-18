export default function MotionMedia({ children, className = '', hero = false }) {
  return (
    <div
      className={`motion-media ${className}`.trim()}
      data-motion="media"
      data-motion-hero={hero || undefined}
    >
      <div className="motion-media__clip">{children}</div>
    </div>
  )
}
