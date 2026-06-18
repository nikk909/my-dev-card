export default function MotionLine({
  children,
  className = '',
  as: Tag = 'span',
  hero,
}) {
  return (
    <Tag className={`motion-line ${className}`.trim()} data-motion-hero={hero}>
      <span className="motion-line__clip">
        <span className="motion-line__text">{children}</span>
      </span>
    </Tag>
  )
}
