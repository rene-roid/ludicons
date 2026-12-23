import type { SVGProps } from 'react'

export interface SectionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sign is two letter S's hooked together (signum sectionis): they unhook and slide apart to stand side by side as SS,
// hold a beat, then snap back together and lock into the section sign.
const css = `
.la-section:hover .la-section__upper, .la-section.la-on .la-section__upper { animation: la-section-upper 1s both; }
.la-section:hover .la-section__lower, .la-section.la-on .la-section__lower { animation: la-section-lower 1s both; }
@keyframes la-section-upper {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  34%, 57% { transform: translate(-5.8px, 3.5px); animation-timing-function: cubic-bezier(.6, 0, .7, 1); }
  79%, 100% { transform: none; }
}
@keyframes la-section-lower {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  34%, 57% { transform: translate(5.8px, -3.5px); animation-timing-function: cubic-bezier(.6, 0, .7, 1); }
  79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-section .la-section__upper, .la-section .la-section__lower { animation: none !important; } }
`

export function SectionIcon({ size = 24, animate, className, ...props }: SectionIconProps) {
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
      className={`la-section${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-section__upper" d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" />
      <path className="la-section__lower" d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" />
    </svg>
  )
}

export default SectionIcon
