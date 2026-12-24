import type { SVGProps } from 'react'

export interface LetterNPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// N is for note: the slanted stroke swings up and is a beam, the two stems get round black heads, and the N is a
// pair of notes that dances to its own tune, da, da, dum; then the heads pop, the beam drops and it is an N again.
const css = `
.la-letter-n-playful .la-letter-n-playful__dance { transform-box: view-box; transform-origin: 12px 20px; }
.la-letter-n-playful .la-letter-n-playful__fx-low { transform-box: view-box; transform-origin: 5.5px 18px; }
.la-letter-n-playful .la-letter-n-playful__fx-high { transform-box: view-box; transform-origin: 16.7px 16.2px; }
.la-letter-n-playful .la-letter-n-playful__fx-left, .la-letter-n-playful .la-letter-n-playful__fx-beam, .la-letter-n-playful .la-letter-n-playful__fx-right, .la-letter-n-playful .la-letter-n-playful__fx-low, .la-letter-n-playful .la-letter-n-playful__fx-high { opacity: 0; }
.la-letter-n-playful:hover .la-letter-n-playful__letter, .la-letter-n-playful.la-on .la-letter-n-playful__letter { animation: la-letter-n-playful-letter 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-left, .la-letter-n-playful.la-on .la-letter-n-playful__fx-left { animation: la-letter-n-playful-show-left 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-right, .la-letter-n-playful.la-on .la-letter-n-playful__fx-right { animation: la-letter-n-playful-show-right 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-beam, .la-letter-n-playful.la-on .la-letter-n-playful__fx-beam { animation: la-letter-n-playful-show-beam 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-low, .la-letter-n-playful.la-on .la-letter-n-playful__fx-low { animation: la-letter-n-playful-show-low 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-high, .la-letter-n-playful.la-on .la-letter-n-playful__fx-high { animation: la-letter-n-playful-show-high 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__dance, .la-letter-n-playful.la-on .la-letter-n-playful__dance { animation: la-letter-n-playful-dance 1.4s both; }
@keyframes la-letter-n-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.143% { opacity: 0; animation-timing-function: steps(1, end); }
  92.143%, 100% { opacity: 1; }
}
@keyframes la-letter-n-playful-show-left {
  0% { opacity: 0; d: path("M6 20L6 4"); animation-timing-function: steps(1, end); }
  2.143% { opacity: 1; d: path("M6 20L6 4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.429% { opacity: 1; d: path("M8 18L8 6.5"); animation-timing-function: linear; }
  77.143% { opacity: 1; d: path("M8 18L8 6.5"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.143% { opacity: 1; d: path("M6 20L6 4"); animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; d: path("M6 20L6 4"); }
}
@keyframes la-letter-n-playful-show-right {
  0% { opacity: 0; d: path("M18 20L18 4"); animation-timing-function: steps(1, end); }
  2.143% { opacity: 1; d: path("M18 20L18 4"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.429% { opacity: 1; d: path("M19.2 16.2L19.2 4.5"); animation-timing-function: linear; }
  77.143% { opacity: 1; d: path("M19.2 16.2L19.2 4.5"); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.143% { opacity: 1; d: path("M18 20L18 4"); animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; d: path("M18 20L18 4"); }
}
@keyframes la-letter-n-playful-show-beam {
  0% { opacity: 0; d: path("M6 4L18 20"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  2.143% { opacity: 1; d: path("M6 4L18 20"); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.429% { opacity: 1; d: path("M8 6.5L19.2 4.5"); stroke-width: 3.6px; animation-timing-function: linear; }
  77.143% { opacity: 1; d: path("M8 6.5L19.2 4.5"); stroke-width: 3.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.143% { opacity: 1; d: path("M6 4L18 20"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; d: path("M6 4L18 20"); stroke-width: 2px; }
}
@keyframes la-letter-n-playful-show-low {
  0% { opacity: 0; transform: rotate(-20deg) scale(.3); animation-timing-function: steps(1, end); }
  12.143% { opacity: 1; transform: rotate(-20deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.714% { opacity: 1; transform: rotate(-20deg); animation-timing-function: linear; }
  74.286% { opacity: 1; transform: rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.714% { opacity: 1; transform: rotate(-20deg) scale(.3); animation-timing-function: steps(1, end); }
  81.071%, 100% { opacity: 0; transform: rotate(-20deg) scale(.3); }
}
@keyframes la-letter-n-playful-show-high {
  0% { opacity: 0; transform: rotate(-20deg) scale(.3); animation-timing-function: steps(1, end); }
  12.143% { opacity: 1; transform: rotate(-20deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.714% { opacity: 1; transform: rotate(-20deg); animation-timing-function: linear; }
  74.286% { opacity: 1; transform: rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.714% { opacity: 1; transform: rotate(-20deg) scale(.3); animation-timing-function: steps(1, end); }
  81.071%, 100% { opacity: 0; transform: rotate(-20deg) scale(.3); }
}
@keyframes la-letter-n-playful-dance {
  0% { transform: none; animation-timing-function: linear; }
  24.286% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateY(-1px) rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.714% { transform: none; animation-timing-function: linear; }
  37.143% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.857% { transform: translateY(-1px) rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.571% { transform: none; animation-timing-function: linear; }
  50.714% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.286% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.143%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-n-playful .la-letter-n-playful__letter, .la-letter-n-playful .la-letter-n-playful__fx-left, .la-letter-n-playful .la-letter-n-playful__fx-right, .la-letter-n-playful .la-letter-n-playful__fx-beam, .la-letter-n-playful .la-letter-n-playful__fx-low, .la-letter-n-playful .la-letter-n-playful__fx-high, .la-letter-n-playful .la-letter-n-playful__dance { animation: none !important; } }
`

export function LetterNPlayfulIcon({ size = 24, animate, className, ...props }: LetterNPlayfulIconProps) {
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
      className={`la-letter-n-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-n-playful__letter" d="M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4" />
      <g className="la-letter-n-playful__dance">
        <path className="la-letter-n-playful__fx-left" d="M6 20L6 4" />
        <path className="la-letter-n-playful__fx-beam" strokeLinecap="round" d="M6 4L18 20" />
        <path className="la-letter-n-playful__fx-right" d="M18 20L18 4" />
        <ellipse className="la-letter-n-playful__fx-low" cx="5.5" cy="18" rx="3.5" ry="2.7" fill="currentColor" stroke="none" />
        <ellipse className="la-letter-n-playful__fx-high" cx="16.7" cy="16.2" rx="3.5" ry="2.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LetterNPlayfulIcon
