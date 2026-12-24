import type { SVGProps } from 'react'

export interface BlindsPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nosy neighbour: the two middle slats are bent apart and two eyes peek out, look one way and the other, then shut,
// and the slats straighten again. Each bent slat is a stand-in of two halves hinged at its ends.
const css = `
.la-blinds-playful .la-blinds-playful__fx-bent, .la-blinds-playful .la-blinds-playful__fx-eyes { opacity: 0; }
.la-blinds-playful .la-blinds-playful__l1 { transform-box: view-box; transform-origin: 8px 11px; }
.la-blinds-playful .la-blinds-playful__r1 { transform-box: view-box; transform-origin: 20px 11px; }
.la-blinds-playful .la-blinds-playful__l2 { transform-box: view-box; transform-origin: 8px 15px; }
.la-blinds-playful .la-blinds-playful__r2 { transform-box: view-box; transform-origin: 20px 15px; }
.la-blinds-playful .la-blinds-playful__fx-eyes-dot { transform-box: fill-box; transform-origin: center; }
.la-blinds-playful:hover .la-blinds-playful__top, .la-blinds-playful.la-on .la-blinds-playful__top { animation: la-blinds-playful-top 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__bottom, .la-blinds-playful.la-on .la-blinds-playful__bottom { animation: la-blinds-playful-bottom 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__fx-eyes, .la-blinds-playful.la-on .la-blinds-playful__fx-eyes { animation: la-blinds-playful-eyes 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__fx-eyes-dot, .la-blinds-playful.la-on .la-blinds-playful__fx-eyes-dot { animation: la-blinds-playful-eyes-dot 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__flat, .la-blinds-playful.la-on .la-blinds-playful__flat { animation: la-blinds-playful-flat 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__fx-bent, .la-blinds-playful.la-on .la-blinds-playful__fx-bent { animation: la-blinds-playful-bent 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__l1, .la-blinds-playful.la-on .la-blinds-playful__l1 { animation: la-blinds-playful-ccw 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__r2, .la-blinds-playful.la-on .la-blinds-playful__r2 { animation: la-blinds-playful-ccw 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__l2, .la-blinds-playful.la-on .la-blinds-playful__l2 { animation: la-blinds-playful-cw 1.2s both; }
.la-blinds-playful:hover .la-blinds-playful__r1, .la-blinds-playful.la-on .la-blinds-playful__r1 { animation: la-blinds-playful-cw 1.2s both; }
@keyframes la-blinds-playful-top {
  0%, 5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5%, 80% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-blinds-playful-bottom {
  0%, 5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5%, 80% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-blinds-playful-eyes {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  16.67%, 31.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.33%, 49.17% { opacity: 1; transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5%, 68.33% { opacity: 1; transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { opacity: 1; transform: none; animation-timing-function: linear; }
  83.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-blinds-playful-eyes-dot {
  0%, 16.67% { transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.83%, 71.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  82.5%, 100% { transform: scaleY(0); }
}
@keyframes la-blinds-playful-flat {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.83% { opacity: 0; animation-timing-function: steps(1, end); }
  95.83%, 100% { opacity: 1; }
}
@keyframes la-blinds-playful-bent {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.83% { opacity: 1; animation-timing-function: steps(1, end); }
  95.83%, 100% { opacity: 0; }
}
@keyframes la-blinds-playful-ccw {
  0%, 5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5%, 80% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-blinds-playful-cw {
  0%, 5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.5%, 80% { transform: rotate(13deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-blinds-playful .la-blinds-playful__r1, .la-blinds-playful .la-blinds-playful__l2, .la-blinds-playful .la-blinds-playful__r2, .la-blinds-playful .la-blinds-playful__l1, .la-blinds-playful .la-blinds-playful__fx-bent, .la-blinds-playful .la-blinds-playful__flat, .la-blinds-playful .la-blinds-playful__top, .la-blinds-playful .la-blinds-playful__bottom, .la-blinds-playful .la-blinds-playful__fx-eyes, .la-blinds-playful .la-blinds-playful__fx-eyes-dot { animation: none !important; } }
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
      <path className="la-blinds-playful__flat" d="M20 11H8" />
      <path className="la-blinds-playful__bottom" d="M10 19h10" />
      <path className="la-blinds-playful__flat" d="M8 15h12" />
      <path d="M4 3v14" />
      <circle cx="4" cy="19" r="2" />
      <g className="la-blinds-playful__fx-bent">
        <g className="la-blinds-playful__l1"><path className="la-blinds-playful__fx-bent-half" d="M8 11h6" /></g>
        <g className="la-blinds-playful__r1"><path className="la-blinds-playful__fx-bent-half" d="M20 11h-6" /></g>
        <g className="la-blinds-playful__l2"><path className="la-blinds-playful__fx-bent-half" d="M8 15h6" /></g>
        <g className="la-blinds-playful__r2"><path className="la-blinds-playful__fx-bent-half" d="M20 15h-6" /></g>
      </g>
      <g className="la-blinds-playful__fx-eyes">
        <ellipse className="la-blinds-playful__fx-eyes-dot" cx="11.9" cy="13.1" rx="1.4" ry="1.7" fill="currentColor" stroke="none" />
        <ellipse className="la-blinds-playful__fx-eyes-dot" cx="16.1" cy="13.1" rx="1.4" ry="1.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default BlindsPlayfulIcon
