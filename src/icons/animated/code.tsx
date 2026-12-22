import type { SVGProps } from 'react'

export interface CodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snapped shut (the bracket family's snap, as in brackets and braces): the two angle brackets open their arms wide
// like jaws, then snap together so hard that their open ends meet in the middle and they lock into one closed
// diamond, which squats a little with the click; they hold it a beat and ease back apart to their places. The frame
// is full width, so the wind-up is the arms opening (scaleY about each tip) rather than a lean outward.
const css = `
.la-code .la-code__left { transform-box: view-box; transform-origin: 2px 12px; }
.la-code .la-code__right { transform-box: view-box; transform-origin: 22px 12px; }
.la-code .la-code__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-code:hover .la-code__left, .la-code.la-on .la-code__left { animation: la-code-left 1.1s both; }
.la-code:hover .la-code__right, .la-code.la-on .la-code__right { animation: la-code-right 1.1s both; }
.la-code:hover .la-code__box, .la-code.la-on .la-code__box { animation: la-code-lock 1.1s both; }
@keyframes la-code-left {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: scaleY(1.16); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  34%, 44% { transform: translateX(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-code-right {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20% { transform: scaleY(1.16); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  34%, 44% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-code-lock {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: scale(1.08, .92); animation-timing-function: ease-in-out; }
  44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-code .la-code__left, .la-code .la-code__right, .la-code .la-code__box { animation: none !important; } }
`

export function CodeIcon({ size = 24, animate, className, ...props }: CodeIconProps) {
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
      className={`la-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-code__box">
        <path className="la-code__right" d="m16 18 6-6-6-6" />
        <path className="la-code__left" d="m8 6-6 6 6 6" />
      </g>
    </svg>
  )
}

export default CodeIcon
