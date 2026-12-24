import type { SVGProps } from 'react'

export interface LetterNPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// N is for note: the slanted stroke swings up and is a beam, the two stems get round black heads, and the N is a pair
// of notes that dances to its own tune, da, da, dum; then the heads pop, the beam drops and it is an N again.
const css = `
.la-letter-n-playful .la-letter-n-playful__dance { transform-box: view-box; transform-origin: 12px 20px; }
.la-letter-n-playful .la-letter-n-playful__fx-low { transform-box: view-box; transform-origin: 5.5px 18px; }
.la-letter-n-playful .la-letter-n-playful__fx-high { transform-box: view-box; transform-origin: 16.7px 16.2px; }
.la-letter-n-playful .la-letter-n-playful__fx-low, .la-letter-n-playful .la-letter-n-playful__fx-high { opacity: 0; }
.la-letter-n-playful .la-letter-n-playful__fx-notes { opacity: 0; }
.la-letter-n-playful .la-letter-n-playful__fx-notes-beam { transform-box: view-box; transform-origin: 6px 4px; }
.la-letter-n-playful:hover .la-letter-n-playful__letter, .la-letter-n-playful.la-on .la-letter-n-playful__letter { animation: la-letter-n-playful-letter 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-low, .la-letter-n-playful.la-on .la-letter-n-playful__fx-low { animation: la-letter-n-playful-show-low 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-high, .la-letter-n-playful.la-on .la-letter-n-playful__fx-high { animation: la-letter-n-playful-show-high 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__dance, .la-letter-n-playful.la-on .la-letter-n-playful__dance { animation: la-letter-n-playful-dance 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-notes, .la-letter-n-playful.la-on .la-letter-n-playful__fx-notes { animation: la-letter-n-playful-notes 1.4s steps(1, end) both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-notes-left, .la-letter-n-playful.la-on .la-letter-n-playful__fx-notes-left { animation: la-letter-n-playful-left 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-notes-right, .la-letter-n-playful.la-on .la-letter-n-playful__fx-notes-right { animation: la-letter-n-playful-right 1.4s both; }
.la-letter-n-playful:hover .la-letter-n-playful__fx-notes-beam, .la-letter-n-playful.la-on .la-letter-n-playful__fx-notes-beam { animation: la-letter-n-playful-beam 1.4s linear both; }
@keyframes la-letter-n-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.143% { opacity: 0; animation-timing-function: steps(1, end); }
  92.143%, 100% { opacity: 1; }
}
@keyframes la-letter-n-playful-show-low {
  0% { opacity: 0; transform: rotate(-20deg) scale(.3); animation-timing-function: steps(1, end); }
  12.143% { opacity: 1; transform: rotate(-20deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.714% { opacity: 1; transform: rotate(-20deg); animation-timing-function: linear; }
  74.29% { opacity: 1; transform: rotate(-20deg) scale(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  84.29% { opacity: 1; transform: rotate(-20deg) scale(0); animation-timing-function: steps(1, end); }
  84.36%, 100% { opacity: 0; transform: rotate(-20deg) scale(0); }
}
@keyframes la-letter-n-playful-show-high {
  0% { opacity: 0; transform: rotate(-20deg) scale(.3); animation-timing-function: steps(1, end); }
  12.143% { opacity: 1; transform: rotate(-20deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.714% { opacity: 1; transform: rotate(-20deg); animation-timing-function: linear; }
  74.29% { opacity: 1; transform: rotate(-20deg) scale(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  84.29% { opacity: 1; transform: rotate(-20deg) scale(0); animation-timing-function: steps(1, end); }
  84.36%, 100% { opacity: 0; transform: rotate(-20deg) scale(0); }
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
  59.286% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { transform: none; }
}
@keyframes la-letter-n-playful-notes {
  0% { opacity: 0; }
  2.143% { opacity: 1; }
  92.5%, 100% { opacity: 0; }
}
@keyframes la-letter-n-playful-left {
  0%, 2.143% { transform: none; stroke-dasharray: 16.1 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.429%, 77.143% { transform: translate(2px, -2px); stroke-dasharray: 11.5 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.143%, 100% { transform: none; stroke-dasharray: 16.1 40; }
}
@keyframes la-letter-n-playful-right {
  0%, 2.143% { transform: none; stroke-dasharray: 16.1 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.429%, 77.143% { transform: translate(1.2px, -3.8px); stroke-dasharray: 11.7 40; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.143%, 100% { transform: none; stroke-dasharray: 16.1 40; }
}
@keyframes la-letter-n-playful-beam {
  0%, 2.143% { transform: none; stroke-dasharray: 20.1 40; stroke-width: 2px; }
  4.46% { transform: translate(0.16px, 0.2px) rotate(-2.5deg); stroke-dasharray: 18.83 40; stroke-width: 2.13px; }
  5.49% { transform: translate(0.4px, 0.5px) rotate(-6.8deg); stroke-dasharray: 17.14 40; stroke-width: 2.32px; }
  6.34% { transform: translate(0.7px, 0.88px) rotate(-13.5deg); stroke-dasharray: 15.21 40; stroke-width: 2.56px; }
  7.14% { transform: translate(1px, 1.25px) rotate(-22deg); stroke-dasharray: 13.55 40; stroke-width: 2.8px; }
  8.12% { transform: translate(1.3px, 1.63px) rotate(-32.6deg); stroke-dasharray: 12.26 40; stroke-width: 3.04px; }
  9.58% { transform: translate(1.6px, 2px) rotate(-45.1deg); stroke-dasharray: 11.47 40; stroke-width: 3.28px; }
  11.65% { transform: translate(1.84px, 2.3px) rotate(-56deg); stroke-dasharray: 11.28 40; stroke-width: 3.47px; }
  16.429%, 77.143% { transform: translate(2px, 2.5px) rotate(-63.3deg); stroke-dasharray: 11.38 40; stroke-width: 3.6px; }
  79.58% { transform: translate(1.84px, 2.3px) rotate(-56deg); stroke-dasharray: 11.28 40; stroke-width: 3.47px; }
  80.65% { transform: translate(1.6px, 2px) rotate(-45.1deg); stroke-dasharray: 11.47 40; stroke-width: 3.28px; }
  81.55% { transform: translate(1.3px, 1.63px) rotate(-32.6deg); stroke-dasharray: 12.26 40; stroke-width: 3.04px; }
  82.39% { transform: translate(1px, 1.25px) rotate(-22deg); stroke-dasharray: 13.55 40; stroke-width: 2.8px; }
  83.42% { transform: translate(0.7px, 0.88px) rotate(-13.5deg); stroke-dasharray: 15.21 40; stroke-width: 2.56px; }
  84.95% { transform: translate(0.4px, 0.5px) rotate(-6.8deg); stroke-dasharray: 17.14 40; stroke-width: 2.32px; }
  87.12% { transform: translate(0.16px, 0.2px) rotate(-2.5deg); stroke-dasharray: 18.83 40; stroke-width: 2.13px; }
  92.143%, 100% { transform: none; stroke-dasharray: 20.1 40; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-n-playful .la-letter-n-playful__letter, .la-letter-n-playful .la-letter-n-playful__fx-low, .la-letter-n-playful .la-letter-n-playful__fx-high, .la-letter-n-playful .la-letter-n-playful__dance, .la-letter-n-playful .la-letter-n-playful__fx-notes, .la-letter-n-playful .la-letter-n-playful__fx-notes-left, .la-letter-n-playful .la-letter-n-playful__fx-notes-right, .la-letter-n-playful .la-letter-n-playful__fx-notes-beam { animation: none !important; } }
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
        <g className="la-letter-n-playful__fx-notes">
          <path className="la-letter-n-playful__fx-notes-left" d="M6 20V4" />
          <path className="la-letter-n-playful__fx-notes-beam" d="m6 4 12 16" />
          <path className="la-letter-n-playful__fx-notes-right" d="M18 20V4" />
        </g>
        <ellipse className="la-letter-n-playful__fx-low" cx="5.5" cy="18" rx="3.5" ry="2.7" fill="currentColor" stroke="none" />
        <ellipse className="la-letter-n-playful__fx-high" cx="16.7" cy="16.2" rx="3.5" ry="2.7" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default LetterNPlayfulIcon
