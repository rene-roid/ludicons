import type { SVGProps } from 'react'

export interface BracketsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Closed up: the brackets lean apart, then are pushed together until their arms meet in the middle and they lock
// into one closed box (which squats a little with the click), hold it, and ease back open to their places.
const css = `
.la-brackets__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-brackets:hover .la-brackets__left, .la-brackets.la-on .la-brackets__left { animation: la-brackets-left 1.1s both; }
.la-brackets:hover .la-brackets__right, .la-brackets.la-on .la-brackets__right { animation: la-brackets-right 1.1s both; }
.la-brackets:hover .la-brackets__box, .la-brackets.la-on .la-brackets__box { animation: la-brackets-lock 1.1s both; }
@keyframes la-brackets-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  18.18% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  36.36%, 50.91% { transform: translateX(4px); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  54.55% { transform: translateX(3.85px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.82%, 100% { transform: none; }
}
@keyframes la-brackets-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  18.18% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  36.36%, 50.91% { transform: translateX(-4px); animation-timing-function: cubic-bezier(.6, 0, .8, .4); }
  54.55% { transform: translateX(-3.85px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81.82%, 100% { transform: none; }
}
@keyframes la-brackets-lock {
  0%, 36.36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { transform: scale(1.06, .94); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-brackets .la-brackets__left, .la-brackets .la-brackets__right, .la-brackets .la-brackets__box { animation: none !important; } }
`

export function BracketsIcon({ size = 24, animate, className, ...props }: BracketsIconProps) {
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
      className={`la-brackets${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brackets__box">
        <path className="la-brackets__right" d="M16 3h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-3" />
        <path className="la-brackets__left" d="M8 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3" />
      </g>
    </svg>
  )
}

export default BracketsIcon
