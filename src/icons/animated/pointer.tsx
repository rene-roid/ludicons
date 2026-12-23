import { useId, type SVGProps } from 'react'

export interface PointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tap: the hand cocks back, then swings in as its index finger plunges down into the hand and presses, a click wave
// springs off its tip, and it lifts back up. The moving finger is a stand-in clipped at the knuckle, so it goes in
// behind the hand while the rest of it stays put.
const css = `
.la-pointer .la-pointer__hand { transform-box: view-box; transform-origin: 14px 14px; }
.la-pointer .la-pointer__fx-tap, .la-pointer .la-pointer__fx-tip, .la-pointer .la-pointer__fx-wave { opacity: 0; }
.la-pointer:hover .la-pointer__hand, .la-pointer.la-on .la-pointer__hand { animation: la-pointer-swing 1s both; }
.la-pointer:hover .la-pointer__finger, .la-pointer.la-on .la-pointer__finger { animation: la-pointer-finger 1s steps(1, end) both; }
.la-pointer:hover .la-pointer__fx-tap, .la-pointer.la-on .la-pointer__fx-tap { animation: la-pointer-tap 1s steps(1, end) both; }
.la-pointer:hover .la-pointer__fx-tip, .la-pointer.la-on .la-pointer__fx-tip { animation: la-pointer-tap 1s steps(1, end) both, la-pointer-press 1s both; }
.la-pointer:hover .la-pointer__fx-wave, .la-pointer.la-on .la-pointer__fx-wave { animation: la-pointer-wave 1s steps(1, end) both; }
@keyframes la-pointer-swing {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  24%, 30% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 100% { transform: none; }
}
@keyframes la-pointer-finger {
  0% { opacity: 1; }
  8% { opacity: 0; }
  91%, 100% { opacity: 1; }
}
@keyframes la-pointer-tap {
  0% { opacity: 0; }
  8% { opacity: 1; }
  91%, 100% { opacity: 0; }
}
@keyframes la-pointer-press {
  0%, 32% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42%, 64% { transform: translateY(4.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-pointer-wave {
  0% { opacity: 0; }
  42% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pointer .la-pointer__hand, .la-pointer .la-pointer__finger, .la-pointer .la-pointer__fx-tap, .la-pointer .la-pointer__fx-tip, .la-pointer .la-pointer__fx-wave { animation: none !important; } }
`

export function PointerIcon({ size = 24, animate, className, ...props }: PointerIconProps) {
  const clip = `la-pointer-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clip}>
          <rect x="0" y="0" width="24" height="9.5" />
        </clipPath>
      </defs>
      <g className="la-pointer__hand">
        <path d="M22 14a8 8 0 0 1-8 8" />
        <path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
        <path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
        <path className="la-pointer__finger" d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
        <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        <g>
          <path className="la-pointer__fx-tap" d="M6 9.5V14" />
          <g clipPath={`url(#${clip})`}>
            <path className="la-pointer__fx-tip" d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v5.5" />
          </g>
          <path className="la-pointer__fx-tap" d="M10 9.5v.01" />
        </g>
      </g>
      <path className="la-pointer__fx-wave" d="M3.4 4.65A6 6 0 0 1 10.8 3.2" />
    </svg>
  )
}

export default PointerIcon
