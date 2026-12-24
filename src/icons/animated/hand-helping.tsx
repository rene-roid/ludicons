import type { SVGProps } from 'react'

export interface HandHelpingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Caught: somebody falls out of the sky, the hand goes down to meet them and gives under the weight, holds them safe
// for a moment, then heaves them back up to where they came from.
const css = `
.la-hand-helping { overflow: visible; }
.la-hand-helping .la-hand-helping__fx-person { opacity: 0; }
.la-hand-helping:hover .la-hand-helping__hand, .la-hand-helping.la-on .la-hand-helping__hand { animation: la-hand-helping-catch 1.3s both; }
.la-hand-helping:hover .la-hand-helping__fx-person, .la-hand-helping.la-on .la-hand-helping__fx-person { animation: la-hand-helping-fall 1.3s both, la-hand-helping-person-show 1.3s both; }
@keyframes la-hand-helping-catch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.69% { transform: translate(0px, 2.6px); animation-timing-function: linear; }
  30.77% { transform: translate(0px, 2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.92% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.69% { transform: translate(0px, 2.6px); animation-timing-function: linear; }
  61.54% { transform: translate(0px, 2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.23% { transform: translate(0px, 3.8px); animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  76.92% { transform: translate(0px, -1.6px); animation-timing-function: linear; }
  80.77% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.92%, 100% { transform: none; }
}
@keyframes la-hand-helping-fall {
  0% { transform: translate(0px, -8px); animation-timing-function: steps(1, end); }
  10% { transform: translate(0px, -8px); animation-timing-function: cubic-bezier(.4, 0, .9, .7); }
  30.77% { transform: translate(0px, 2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.92% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.69% { transform: translate(0px, 2.6px); animation-timing-function: linear; }
  61.54% { transform: translate(0px, 2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.23% { transform: translate(0px, 3.8px); animation-timing-function: cubic-bezier(.5, 0, .7, .5); }
  76.92% { transform: translate(0px, -1.6px); animation-timing-function: cubic-bezier(.2, .5, .5, 1); }
  89.23%, 100% { transform: translate(0px, -8px); }
}
@keyframes la-hand-helping-person-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  89.23%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-helping .la-hand-helping__hand, .la-hand-helping .la-hand-helping__fx-person { animation: none !important; } }
`

export function HandHelpingIcon({ size = 24, animate, className, ...props }: HandHelpingIconProps) {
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
      className={`la-hand-helping${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hand-helping__hand">
        <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" />
        <path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
        <path d="m2 13 6 6" />
      </g>
      <g className="la-hand-helping__fx-person" fill="currentColor" stroke="none">
        <circle className="la-hand-helping__fx-person-head" cx="13" cy="-1.1" r="2.1" />
        <path className="la-hand-helping__fx-person-body" d="M9.6 6.2V5a3 3 0 0 1 3-3h.8a3 3 0 0 1 3 3v1.2z" />
      </g>
    </svg>
  )
}

export default HandHelpingIcon
