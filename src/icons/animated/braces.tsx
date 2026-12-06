import type { SVGProps } from 'react'

export interface BracesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut: the braces lean out, spreading apart, then snap shut on the middle so hard their tips clack
// together, hold there a beat, and ease back out to their places.
const css = `
.la-braces:hover .la-braces__left, .la-braces.la-on .la-braces__left { animation: la-braces-left 0.9s both; }
.la-braces:hover .la-braces__right, .la-braces.la-on .la-braces__right { animation: la-braces-right 0.9s both; }
@keyframes la-braces-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  24.44%, 27.78% { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.67%, 46.67% { transform: translateX(2.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  83.33%, 100% { transform: none; }
}
@keyframes la-braces-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  24.44%, 27.78% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36.67%, 46.67% { transform: translateX(-2.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  83.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-braces .la-braces__left, .la-braces .la-braces__right { animation: none !important; } }
`

export function BracesIcon({ size = 24, animate, className, ...props }: BracesIconProps) {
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
      className={`la-braces${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-braces__left" d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
      <path className="la-braces__right" d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
    </svg>
  )
}

export default BracesIcon
