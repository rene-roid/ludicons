import { type SVGProps, useId } from 'react'

export interface WholeWordIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Match whole word: the bracket tries just the a, then just the b, no good; it opens out under both and the whole
// word lights up as found, white letters on solid ink.
const css = `
.la-whole-word .la-whole-word__fx-ink { opacity: 0; }
.la-whole-word:hover .la-whole-word__bracket, .la-whole-word.la-on .la-whole-word__bracket { animation: la-whole-word-try 1.2s both; }
.la-whole-word:hover .la-whole-word__fx-ink-level, .la-whole-word.la-on .la-whole-word__fx-ink-level { animation: la-whole-word-found 1.2s both; }
.la-whole-word:hover .la-whole-word__level, .la-whole-word.la-on .la-whole-word__level { animation: la-whole-word-found 1.2s both; }
.la-whole-word:hover .la-whole-word__fx-ink, .la-whole-word.la-on .la-whole-word__fx-ink { animation: la-whole-word-ink-show 1.2s both; }
@keyframes la-whole-word-try {
  0% { d: path("M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"); animation-timing-function: linear; }
  2.5% { d: path("M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { d: path("M11 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"); animation-timing-function: linear; }
  24.17% { d: path("M11 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.5% { d: path("M22 17v1c0 .5-.5 1-1 1H14c-.5 0-1-.5-1-1v-1"); animation-timing-function: linear; }
  45% { d: path("M22 17v1c0 .5-.5 1-1 1H14c-.5 0-1-.5-1-1v-1"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33%, 100% { d: path("M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"); }
}
@keyframes la-whole-word-found {
  0% { transform: none; animation-timing-function: linear; }
  51.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: translate(0px, -17px); animation-timing-function: linear; }
  83.33% { transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-whole-word-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  51.67% { opacity: 1; animation-timing-function: steps(1, end); }
  95.92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-whole-word .la-whole-word__bracket, .la-whole-word .la-whole-word__fx-ink-level, .la-whole-word .la-whole-word__level, .la-whole-word .la-whole-word__fx-ink { animation: none !important; } }
`

export function WholeWordIcon({ size = 24, animate, className, ...props }: WholeWordIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-whole-word${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-whole-word-page-${uid}`}>
          <path className="la-whole-word__fx-ink-level" d="M0 20h24v18H0z" />
        </clipPath>
        <clipPath id={`la-whole-word-plain-${uid}`}>
          <path className="la-whole-word__level" d="M0 0h24v20H0z" />
        </clipPath>
        <mask id={`la-whole-word-word-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <circle cx="7" cy="12" r="3" stroke="#000" />
          <path stroke="#000" d="M10 9v6M14 7v8" />
          <circle cx="17" cy="12" r="3" stroke="#000" />
        </mask>
      </defs>
      <g clipPath={`url(#la-whole-word-plain-${uid})`}>
        <circle cx="7" cy="12" r="3" />
        <path d="M10 9v6" />
        <circle cx="17" cy="12" r="3" />
        <path d="M14 7v8" />
      </g>
      <path className="la-whole-word__bracket" d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" />
      <g className="la-whole-word__fx-ink" clipPath={`url(#la-whole-word-page-${uid})`}>
        <rect className="la-whole-word__fx-ink-page" x="1" y="4" width="22" height="16" rx="2" fill="currentColor" stroke="none" mask={`url(#la-whole-word-word-${uid})`} />
      </g>
    </svg>
  )
}

export default WholeWordIcon
