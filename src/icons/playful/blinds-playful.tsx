import type { SVGProps } from 'react'

export interface BlindsPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nosy neighbour: the slats are pushed apart in the middle and two eyes peek out, look one way and the other,
// blink, and the blinds snap shut.
const css = `
.la-blinds-playful .la-blinds-playful__fx-up, .la-blinds-playful .la-blinds-playful__fx-down, .la-blinds-playful .la-blinds-playful__fx-eyes { opacity: 0; }
.la-blinds-playful .la-blinds-playful__fx-up { transform-box: view-box; transform-origin: 14px 11px; }
.la-blinds-playful .la-blinds-playful__fx-down { transform-box: view-box; transform-origin: 14px 15px; }
.la-blinds-playful .la-blinds-playful__fx-eyes-dot { transform-box: fill-box; transform-origin: center; }
.la-blinds-playful:hover .la-blinds-playful__top, .la-blinds-playful.la-on .la-blinds-playful__top { animation: la-blinds-playful-top 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__up, .la-blinds-playful.la-on .la-blinds-playful__up { animation: la-blinds-playful-up 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__down, .la-blinds-playful.la-on .la-blinds-playful__down { animation: la-blinds-playful-up 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__fx-up, .la-blinds-playful.la-on .la-blinds-playful__fx-up { animation: la-blinds-playful-fx-up 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__fx-down, .la-blinds-playful.la-on .la-blinds-playful__fx-down { animation: la-blinds-playful-fx-up 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__bottom, .la-blinds-playful.la-on .la-blinds-playful__bottom { animation: la-blinds-playful-bottom 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__fx-eyes, .la-blinds-playful.la-on .la-blinds-playful__fx-eyes { animation: la-blinds-playful-eyes 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__fx-eyes-dot, .la-blinds-playful.la-on .la-blinds-playful__fx-eyes-dot { animation: la-blinds-playful-eyes-dot 1.2s both; }
@keyframes la-blinds-playful-top {
  0%, 5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5%, 83.33% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: none; }
}
@keyframes la-blinds-playful-up {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.83% { opacity: 0; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 1; }
}
@keyframes la-blinds-playful-fx-up {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5%, 83.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-blinds-playful-bottom {
  0%, 5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5%, 83.33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.83%, 100% { transform: none; }
}
@keyframes la-blinds-playful-eyes {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  19.17%, 31.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.33%, 49.17% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5%, 68.33% { opacity: 1; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; transform: none; }
}
@keyframes la-blinds-playful-eyes-dot {
  0%, 19.17% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83% { transform: none; animation-timing-function: steps(1, end); }
  75% { transform: scaleY(.2); animation-timing-function: steps(1, end); }
  80% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.33%, 100% { transform: scaleY(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-blinds-playful .la-blinds-playful__top, .la-blinds-playful .la-blinds-playful__up, .la-blinds-playful .la-blinds-playful__down, .la-blinds-playful .la-blinds-playful__fx-up, .la-blinds-playful .la-blinds-playful__fx-down, .la-blinds-playful .la-blinds-playful__bottom, .la-blinds-playful .la-blinds-playful__fx-eyes, .la-blinds-playful .la-blinds-playful__fx-eyes-dot { animation: none !important; } }
`

export function BlindsPlayfulIcon({ size = 24, animate, className, ...props }: BlindsPlayfulIconProps) {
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
      className={`la-blinds-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 3h18" />
      <path className="la-blinds-playful__top" d="M20 7H8" />
      <path className="la-blinds-playful__up" d="M20 11H8" />
      <path className="la-blinds-playful__bottom" d="M10 19h10" />
      <path className="la-blinds-playful__down" d="M8 15h12" />
      <path d="M4 3v14" />
      <circle cx="4" cy="19" r="2" />
      <path className="la-blinds-playful__fx-up" d="M8 11q6-2.2 12 0" />
      <path className="la-blinds-playful__fx-down" d="M8 15q6 2.6 12 0" />
      <g className="la-blinds-playful__fx-eyes">
        <ellipse className="la-blinds-playful__fx-eyes-dot" cx="11.9" cy="13.1" rx="1.4" ry="1.7" fill="currentColor" stroke="none" />
        <ellipse className="la-blinds-playful__fx-eyes-dot" cx="16.1" cy="13.1" rx="1.4" ry="1.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default BlindsPlayfulIcon
