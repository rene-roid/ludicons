import type { SVGProps } from 'react'

export interface PianoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Played: a run up the keyboard, the five white keys pressed one after another, left to right, then a chord: two
// keys together, struck so hard the piano sinks, held, let go. A pressed key fills solid. A note flies up out of the piano on the run and another on the chord.
const css = `
.la-piano .la-piano__fx-one, .la-piano .la-piano__fx-two, .la-piano .la-piano__fx-three, .la-piano .la-piano__fx-four, .la-piano .la-piano__fx-five { opacity: 0; }
.la-piano { overflow: visible; }
.la-piano .la-piano__fx-note, .la-piano .la-piano__fx-last { transform-box: view-box; transform-origin: 0 0; transform: scale(0); }
.la-piano:hover .la-piano__fx-note, .la-piano.la-on .la-piano__fx-note { animation: la-piano-note 1.15s both; }
.la-piano:hover .la-piano__fx-last, .la-piano.la-on .la-piano__fx-last { animation: la-piano-last 1.15s both; }
.la-piano:hover .la-piano__fx-one, .la-piano.la-on .la-piano__fx-one { animation: la-piano-key-one 1.15s steps(1, end) both; }
.la-piano:hover .la-piano__fx-two, .la-piano.la-on .la-piano__fx-two { animation: la-piano-key-two 1.15s steps(1, end) both; }
.la-piano:hover .la-piano__fx-three, .la-piano.la-on .la-piano__fx-three { animation: la-piano-key-three 1.15s steps(1, end) both; }
.la-piano:hover .la-piano__fx-four, .la-piano.la-on .la-piano__fx-four { animation: la-piano-key-four 1.15s steps(1, end) both; }
.la-piano:hover .la-piano__fx-five, .la-piano.la-on .la-piano__fx-five { animation: la-piano-key-five 1.15s steps(1, end) both; }
.la-piano:hover .la-piano__piano, .la-piano.la-on .la-piano__piano { animation: la-piano-sink 1.15s both; }
@keyframes la-piano-key-one {
  0% { opacity: 0; }
  3% { opacity: 1; }
  13% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-piano-key-two {
  0% { opacity: 0; }
  12% { opacity: 1; }
  22% { opacity: 0; }
  54% { opacity: 1; }
  80% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-piano-key-three {
  0% { opacity: 0; }
  21% { opacity: 1; }
  31% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-piano-key-four {
  0% { opacity: 0; }
  30% { opacity: 1; }
  40% { opacity: 0; }
  54% { opacity: 1; }
  80% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-piano-key-five {
  0% { opacity: 0; }
  39% { opacity: 1; }
  49% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-piano-note {
  0%, 12% { transform: translate(18px, 6px) rotate(0deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translate(20px, 2.6px) rotate(0deg) scale(1); animation-timing-function: linear; }
  42% { transform: translate(20.6px, 1px) rotate(0deg) scale(1); animation-timing-function: ease-in; }
  50%, 100% { transform: translate(21px, 0px) rotate(0deg) scale(0); }
}
@keyframes la-piano-last {
  0%, 54% { transform: translate(18px, 6px) rotate(0deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { transform: translate(20px, 2.8px) rotate(0deg) scale(1.1); animation-timing-function: linear; }
  84% { transform: translate(20.6px, 1px) rotate(0deg) scale(1.1); animation-timing-function: ease-in; }
  94%, 100% { transform: translate(21px, 0px) rotate(0deg) scale(0); }
}
@keyframes la-piano-sink {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60%, 78% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-piano .la-piano__fx-note, .la-piano .la-piano__fx-last, .la-piano .la-piano__fx-one, .la-piano .la-piano__fx-two, .la-piano .la-piano__fx-three, .la-piano .la-piano__fx-four, .la-piano .la-piano__fx-five, .la-piano .la-piano__piano { animation: none !important; } }
`

export function PianoIcon({ size = 24, animate, className, ...props }: PianoIconProps) {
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
      className={`la-piano${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-piano__piano">
        <rect className="la-piano__fx-one" x="2" y="13" width="4" height="8" fill="currentColor" stroke="none" />
        <rect className="la-piano__fx-two" x="6" y="13" width="4" height="8" fill="currentColor" stroke="none" />
        <rect className="la-piano__fx-three" x="10" y="13" width="4" height="8" fill="currentColor" stroke="none" />
        <rect className="la-piano__fx-four" x="14" y="13" width="4" height="8" fill="currentColor" stroke="none" />
        <rect className="la-piano__fx-five" x="18" y="13" width="4" height="8" fill="currentColor" stroke="none" />
        <path d="M10 13v4" />
        <path d="M14 13v4" />
        <path d="M18 13v4" />
        <path d="M2 13h20" />
        <path d="M22 11.5A3.5 3.5 0 0 0 18.5 8a3.52 3.52 0 0 1-3.173-2A7 7 0 0 0 2 9v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z" />
        <path d="M6 13v4" />
      </g>
      <path className="la-piano__fx-note" d="M-.1 2.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM-.1 2.3v-5M-.1-2.7l2.6 1.9" fill="currentColor" strokeWidth={1.7} />
      <path className="la-piano__fx-last" d="M-.1 2.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0zM-.1 2.3v-5M-.1-2.7l2.6 1.9" fill="currentColor" strokeWidth={1.7} />
    </svg>
  )
}

export default PianoIcon
