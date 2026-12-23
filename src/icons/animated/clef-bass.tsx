import type { SVGProps } from 'react'

export interface ClefBassIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Low notes: the head of the bass clef booms like a speaker cone, twice, and each boom blows its two dots out into
// sound waves that roll off to the right; then the dots are back.
const css = `
.la-clef-bass .la-clef-bass__fx-cone { transform-box: view-box; transform-origin: 7px 8px; transform: scale(0); }
.la-clef-bass .la-clef-bass__fx-wave-1, .la-clef-bass .la-clef-bass__fx-wave-2 { opacity: 0; }
.la-clef-bass:hover .la-clef-bass__clef, .la-clef-bass.la-on .la-clef-bass__clef { animation: la-clef-bass-kick 1.1s both; }
.la-clef-bass:hover .la-clef-bass__dots, .la-clef-bass.la-on .la-clef-bass__dots { animation: la-clef-bass-dots 1.1s steps(1, end) both; }
.la-clef-bass:hover .la-clef-bass__fx-cone, .la-clef-bass.la-on .la-clef-bass__fx-cone { animation: la-clef-bass-cone 1.1s both; }
.la-clef-bass:hover .la-clef-bass__fx-wave-1, .la-clef-bass.la-on .la-clef-bass__fx-wave-1 { animation: la-clef-bass-w1 1.1s steps(1, end) both; }
.la-clef-bass:hover .la-clef-bass__fx-wave-2, .la-clef-bass.la-on .la-clef-bass__fx-wave-2 { animation: la-clef-bass-w2 1.1s steps(1, end) both; }
@keyframes la-clef-bass-cone {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.18% { transform: scale(.4); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.82% { transform: scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.36% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.18% { transform: scale(.4); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.27% { transform: scale(.4); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.91% { transform: scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.45% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.27% { transform: scale(.4); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.36% { transform: scale(0); }
  100% { transform: scale(0); }
}
@keyframes la-clef-bass-kick {
  0% { transform: none; }
  6.36% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.82% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.36% { transform: translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.18% { transform: none; }
  45.45% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.45% { transform: translate(-1.5px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.27% { transform: none; }
  100% { transform: none; }
}
@keyframes la-clef-bass-dots {
  0% { opacity: 1; }
  11.82% { opacity: 0; }
  80.91% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-clef-bass-w1 {
  0% { opacity: 0; }
  11.82% { opacity: 1; }
  30% { opacity: 0; }
  50.91% { opacity: 1; }
  69.09% { opacity: 0; }
}
@keyframes la-clef-bass-w2 {
  0% { opacity: 0; }
  19.09% { opacity: 1; }
  39.09% { opacity: 0; }
  58.18% { opacity: 1; }
  78.18% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-clef-bass .la-clef-bass__clef, .la-clef-bass .la-clef-bass__dots, .la-clef-bass .la-clef-bass__fx-cone, .la-clef-bass .la-clef-bass__fx-wave-1, .la-clef-bass .la-clef-bass__fx-wave-2 { animation: none !important; } }
`

export function ClefBassIcon({ size = 24, animate, className, ...props }: ClefBassIconProps) {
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
      className={`la-clef-bass${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-clef-bass__dots">
        <path d="M19 11h.01" />
        <path d="M19 6h.01" />
      </g>
      <g className="la-clef-bass__clef">
        <path d="M5 8c0-4 4-4 4-4 6 0 6 6 6 6 0 7-10 11-10 11" />
        <circle cx="7" cy="8" r="2" />
        <circle className="la-clef-bass__fx-cone" cx="7" cy="8" r="3.3" fill="currentColor" stroke="none" />
      </g>
      <path className="la-clef-bass__fx-wave-1" d="M18.3 5.5q1.3 3 0 6" />
      <path className="la-clef-bass__fx-wave-2" d="M21.3 3q2.7 5.5 0 11" />
    </svg>
  )
}

export default ClefBassIcon
