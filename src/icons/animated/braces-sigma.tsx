import type { SVGProps } from 'react'

export interface BracesSigmaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut (shared with braces): the braces lean out, spreading apart, then snap shut on the middle and
// ease back out to their places.
// Written in: while they are spread, the sigma is rewound back along its stroke, then written again in one go
// from its top bar, and the braces snap shut around the finished sum.
const css = `
.la-braces-sigma:hover .la-braces-sigma__left, .la-braces-sigma.la-on .la-braces-sigma__left { animation: la-braces-sigma-left 1.15s both; }
.la-braces-sigma:hover .la-braces-sigma__right, .la-braces-sigma.la-on .la-braces-sigma__right { animation: la-braces-sigma-right 1.15s both; }
.la-braces-sigma:hover .la-braces-sigma__sigma, .la-braces-sigma.la-on .la-braces-sigma__sigma { animation: la-braces-sigma-write 1.15s both; }
@keyframes la-braces-sigma-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  19.13%, 53.91% { transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 66.96% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-braces-sigma-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  19.13%, 53.91% { transform: translateX(1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 66.96% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86.96%, 100% { transform: none; }
}
@keyframes la-braces-sigma-write {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  19.13%, 23.48% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  53.91%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-braces-sigma .la-braces-sigma__left, .la-braces-sigma .la-braces-sigma__right, .la-braces-sigma .la-braces-sigma__sigma { animation: none !important; } }
`

export function BracesSigmaIcon({ size = 24, animate, className, ...props }: BracesSigmaIconProps) {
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
      className={`la-braces-sigma${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-braces-sigma__sigma" pathLength={1} d="M15 9a1 1 0 0 0-.999-1H9.499a.5.5 0 0 0-.416.777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5.5 0 0 0 .416.776h4.602a.9.9 0 0 0 .9-.9" />
      <path className="la-braces-sigma__left" d="M7 3H6a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1" />
      <path className="la-braces-sigma__right" d="M17 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
    </svg>
  )
}

export default BracesSigmaIcon
