import { useId } from 'react'
import type { SVGProps } from 'react'

export interface GuitarIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Strummed: a pick sweeps down across the strings, which twang from side to side, and the music comes out: one note
// springs off the strings above the guitar and floats up, then a second one below, on the next beat.
// The pick cuts a gap round itself as it crosses the lines.
const css = `
.la-guitar .la-guitar__fx-pick, .la-guitar .la-guitar__fx-high, .la-guitar .la-guitar__fx-low { transform-box: view-box; transform-origin: 0 0; transform: scale(0); }
.la-guitar .la-guitar__fx-bow, .la-guitar .la-guitar__fx-bend { opacity: 0; }
.la-guitar:hover .la-guitar__fx-pick, .la-guitar.la-on .la-guitar__fx-pick { animation: la-guitar-strum 1.15s both; }
.la-guitar:hover .la-guitar__guitar, .la-guitar.la-on .la-guitar__guitar { animation: la-guitar-kick 1.15s both; }
.la-guitar:hover .la-guitar__neck, .la-guitar.la-on .la-guitar__neck { animation: la-guitar-neck 1.15s steps(1, end) both; }
.la-guitar:hover .la-guitar__fx-bow, .la-guitar.la-on .la-guitar__fx-bow { animation: la-guitar-bow 1.15s steps(1, end) both; }
.la-guitar:hover .la-guitar__fx-bend, .la-guitar.la-on .la-guitar__fx-bend { animation: la-guitar-bend 1.15s steps(1, end) both; }
.la-guitar:hover .la-guitar__fx-high, .la-guitar.la-on .la-guitar__fx-high { animation: la-guitar-high 1.15s both; }
.la-guitar:hover .la-guitar__fx-low, .la-guitar.la-on .la-guitar__fx-low { animation: la-guitar-low 1.15s both; }
@keyframes la-guitar-strum {
  0% { transform: translate(4px, 5px) rotate(45deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9% { transform: translate(4.3px, 5.3px) rotate(45deg) scale(1); animation-timing-function: ease-in-out; }
  16% { transform: translate(3.7px, 4.4px) rotate(45deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  33%, 40% { transform: translate(20px, 20px) rotate(30deg) scale(1); animation-timing-function: ease-in; }
  48%, 100% { transform: translate(20px, 20px) rotate(30deg) scale(0); }
}
@keyframes la-guitar-kick {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29%, 36% { transform: translate(.9px, .9px); animation-timing-function: ease-in-out; }
  52%, 100% { transform: none; }
}
@keyframes la-guitar-high {
  0%, 30% { transform: translate(8.5px, 9px) rotate(0deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { transform: translate(4.8px, 5.6px) rotate(0deg) scale(1); animation-timing-function: linear; }
  64% { transform: translate(4.6px, 4.6px) rotate(0deg) scale(1); animation-timing-function: ease-in; }
  74%, 100% { transform: translate(4.4px, 3.4px) rotate(0deg) scale(0); }
}
@keyframes la-guitar-low {
  0%, 52% { transform: translate(15px, 15px) rotate(0deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translate(19.2px, 19px) rotate(0deg) scale(1); animation-timing-function: linear; }
  86% { transform: translate(19.4px, 18px) rotate(0deg) scale(1); animation-timing-function: ease-in; }
  97%, 100% { transform: translate(19.6px, 17px) rotate(0deg) scale(0); }
}
@keyframes la-guitar-neck {
  0% { opacity: 1; }
  25% { opacity: 0; }
  45% { opacity: 1; }
  52% { opacity: 0; }
  67% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-guitar-bow {
  0% { opacity: 0; }
  25% { opacity: 1; }
  30% { opacity: 0; }
  35% { opacity: 1; }
  40% { opacity: 0; }
  52% { opacity: 1; }
  57% { opacity: 0; }
  62% { opacity: 1; }
  67% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-guitar-bend {
  0% { opacity: 0; }
  30% { opacity: 1; }
  35% { opacity: 0; }
  40% { opacity: 1; }
  45% { opacity: 0; }
  57% { opacity: 1; }
  62% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-guitar .la-guitar__fx-pick, .la-guitar .la-guitar__guitar, .la-guitar .la-guitar__neck, .la-guitar .la-guitar__fx-bow, .la-guitar .la-guitar__fx-bend, .la-guitar .la-guitar__fx-high, .la-guitar .la-guitar__fx-low { animation: none !important; } }
`

export function GuitarIcon({ size = 24, animate, className, ...props }: GuitarIconProps) {
  const maskId = `la-guitar-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-guitar${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <path className="la-guitar__fx-pick" d="M-2-1.9h4a.5.5 0 0 1 .4.8L.5 2a.6.6 0 0 1-1 0L-2.4-1.1a.5.5 0 0 1 .4-.8z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-guitar__guitar">
          <path className="la-guitar__neck" d="m11.9 12.1 4.514-4.514" />
          <path className="la-guitar__fx-bow" d="M11.9 12.1Q15.8 11.5 16.414 7.586" />
          <path className="la-guitar__fx-bend" d="M11.9 12.1Q12.5 8.2 16.414 7.586" />
          <path d="M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z" />
          <path d="m6 16 2 2" />
          <path d="M8.23 9.85A3 3 0 0 1 11 8a5 5 0 0 1 5 5 3 3 0 0 1-1.85 2.77l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z" />
        </g>
      </g>
      <path className="la-guitar__fx-pick" d="M-2-1.9h4a.5.5 0 0 1 .4.8L.5 2a.6.6 0 0 1-1 0L-2.4-1.1a.5.5 0 0 1 .4-.8z" fill="currentColor" strokeWidth={1.2} />
      <path className="la-guitar__fx-high" d="M-.1 2.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM-.1 2.3v-5M-.1-2.7l2.6 1.9" fill="currentColor" strokeWidth={1.7} />
      <path className="la-guitar__fx-low" d="M-.1 2.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM-.1 2.3v-5M-.1-2.7l2.6 1.9" fill="currentColor" strokeWidth={1.7} />
    </svg>
  )
}

export default GuitarIcon
