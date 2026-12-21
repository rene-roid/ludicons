import type { SVGProps } from 'react'

export interface AmpersandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-ampersand:hover .la-ampersand__stroke, .la-ampersand.la-on .la-ampersand__stroke { animation: la-ampersand-write 1s cubic-bezier(.45, 0, .25, 1) both; }
.la-ampersand:hover .la-ampersand__bar, .la-ampersand.la-on .la-ampersand__bar { animation: la-ampersand-bar 1s ease-in-out both; }
@keyframes la-ampersand-write {
  0%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  30% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .8; }
  76% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
/* the crossbar lifts off first and is only put back once the glyph is written */
@keyframes la-ampersand-bar {
  0%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  18%, 74% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; }
}
@media (prefers-reduced-motion: reduce) {
  .la-ampersand .la-ampersand__stroke, .la-ampersand .la-ampersand__bar { animation: none !important; }
}
`

export function AmpersandIcon({ size = 24, animate, className, ...props }: AmpersandIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-ampersand${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ampersand__stroke" pathLength={1} d="M17.5 12a8 8 0 0 1-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13" />
      <path className="la-ampersand__bar" pathLength={1} d="M16 12h3" />
    </svg>
  )
}

export default AmpersandIcon
