import { type SVGProps, useId } from 'react'

export interface HandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stop: the four fingers fold down into the palm and are thrown open all at once, and the raised hand turns
// solid from the wrist to the fingertips; it stands for a beat and the ink sinks away.
const css = `
.la-hand .la-hand__fx-close, .la-hand .la-hand__fx-solid { opacity: 0; }
.la-hand .la-hand__fx-edge { opacity: 0; transform: translateY(24px); }
.la-hand:hover .la-hand__art, .la-hand.la-on .la-hand__art { animation: la-hand-art 0.95s both; }
.la-hand:hover .la-hand__fx-close, .la-hand.la-on .la-hand__fx-close { animation: la-hand-close 0.95s both; }
.la-hand:hover .la-hand__fx-close-index, .la-hand.la-on .la-hand__fx-close-index { animation: la-hand-index 0.95s both; }
.la-hand:hover .la-hand__fx-close-middle, .la-hand.la-on .la-hand__fx-close-middle { animation: la-hand-middle 0.95s both; }
.la-hand:hover .la-hand__fx-close-ring, .la-hand.la-on .la-hand__fx-close-ring { animation: la-hand-ring 0.95s both; }
.la-hand:hover .la-hand__fx-close-pinky, .la-hand.la-on .la-hand__fx-close-pinky { animation: la-hand-pinky 0.95s both; }
.la-hand:hover .la-hand__fx-solid, .la-hand.la-on .la-hand__fx-solid { animation: la-hand-solid 0.95s both; }
.la-hand:hover .la-hand__fx-edge, .la-hand.la-on .la-hand__fx-edge { animation: la-hand-edge 0.95s both; }
@keyframes la-hand-art {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.58% { opacity: 0; animation-timing-function: steps(1, end); }
  48.42%, 100% { opacity: 1; }
}
@keyframes la-hand-close {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.58% { opacity: 1; animation-timing-function: steps(1, end); }
  48.42%, 100% { opacity: 0; }
}
@keyframes la-hand-index {
  0%, 2.11% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.05%, 32.63% { transform: translate(0px, 4.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.37%, 100% { transform: none; }
}
@keyframes la-hand-middle {
  0%, 3.68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.63%, 32.63% { transform: translate(0px, 6.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.37%, 100% { transform: none; }
}
@keyframes la-hand-ring {
  0%, 5.26% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.21%, 32.63% { transform: translate(0px, 4.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.37%, 100% { transform: none; }
}
@keyframes la-hand-pinky {
  0%, 6.84% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.79%, 32.63% { transform: translate(0px, 2.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.37%, 100% { transform: none; }
}
@keyframes la-hand-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  34.74% { opacity: 1; animation-timing-function: steps(1, end); }
  97.89%, 100% { opacity: 0; }
}
@keyframes la-hand-edge {
  0%, 35.79% { opacity: 1; transform: translate(0px, 23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.74%, 72.63% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { opacity: 1; transform: translate(0px, 23px); }
}
@media (prefers-reduced-motion: reduce) { .la-hand .la-hand__art, .la-hand .la-hand__fx-close, .la-hand .la-hand__fx-close-index, .la-hand .la-hand__fx-close-middle, .la-hand .la-hand__fx-close-ring, .la-hand .la-hand__fx-close-pinky, .la-hand .la-hand__fx-solid, .la-hand .la-hand__fx-edge { animation: none !important; } }
`

export function HandIcon({ size = 24, animate, className, ...props }: HandIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const palmId = `la-hand-palm-${uid}`
  const inkId = `la-hand-ink-${uid}`
  const artId = `la-hand-art-${uid}`
  const cutId = `la-hand-cut-${uid}`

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
      className={`la-hand${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={palmId}>
          <path d="M3 0h22v11.4H3z" />
        </clipPath>
        <clipPath id={inkId}>
          <path className="la-hand__fx-edge" d="M0 0h24v24H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={artId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path className="la-hand__fx-edge" d="M0 0h24v24H0z" fill="#000" stroke="none" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={cutId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path d="M10 3v7.5M14 3.4V10M18 5.4V11" stroke="#000" strokeWidth={1.6} />
        </mask>
      </defs>
      <g className="la-hand__art">
        <g mask={`url(#${artId})`}>
          <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
          <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2" />
          <path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </g>
      </g>
      <g className="la-hand__fx-close" mask={`url(#${artId})`}>
        <path className="la-hand__fx-close-in" d="M22 11.4V14a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15M6 11.4V14" />
        <g clipPath={`url(#${palmId})`}>
          <path className="la-hand__fx-close-index" d="M10 10.5V6a2 2 0 0 0-4 0v8" />
          <path className="la-hand__fx-close-middle" d="M14 10V4a2 2 0 0 0-4 0v7" />
          <path className="la-hand__fx-close-ring" d="M18 11V6a2 2 0 0 0-4 0v5" />
          <path className="la-hand__fx-close-pinky" d="M22 14V8a2 2 0 0 0-4 0v5" />
        </g>
      </g>
      <g className="la-hand__fx-solid" clipPath={`url(#${inkId})`}>
        <path className="la-hand__fx-solid-in" fill="currentColor" mask={`url(#${cutId})`} d="M6 14V6a2 2 0 0 1 4 0V4a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15z" />
      </g>
    </svg>
  )
}

export default HandIcon
