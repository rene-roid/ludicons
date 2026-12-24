import { type SVGProps, useId } from 'react'

export interface CastleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Evening at the castle: as dusk comes down over the towers the windows light up one after another, last of all the
// gate, and then day breaks from the ground up.
const css = `
.la-castle .la-castle__fx-night { opacity: 0; }
.la-castle .la-castle__w0 { transform-box: view-box; transform-origin: 9.6px 8px; }
.la-castle .la-castle__w1 { transform-box: view-box; transform-origin: 14.4px 8px; }
.la-castle .la-castle__w2 { transform-box: view-box; transform-origin: 5.8px 15.5px; }
.la-castle .la-castle__w3 { transform-box: view-box; transform-origin: 18.2px 15.5px; }
.la-castle .la-castle__gate { transform-box: view-box; transform-origin: 12px 21px; }
.la-castle:hover .la-castle__fx-night, .la-castle.la-on .la-castle__fx-night { animation: la-castle-night 1s both, la-castle-night-show 1s both; }
.la-castle:hover .la-castle__w0, .la-castle.la-on .la-castle__w0 { animation: la-castle-window-0 1s both; }
.la-castle:hover .la-castle__w1, .la-castle.la-on .la-castle__w1 { animation: la-castle-window-1 1s both; }
.la-castle:hover .la-castle__w2, .la-castle.la-on .la-castle__w2 { animation: la-castle-window-2 1s both; }
.la-castle:hover .la-castle__w3, .la-castle.la-on .la-castle__w3 { animation: la-castle-window-3 1s both; }
.la-castle:hover .la-castle__gate, .la-castle.la-on .la-castle__gate { animation: la-castle-gate 1s both; }
@keyframes la-castle-night {
  0%, 1.48% { transform: translate(0px, -20px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  26% { transform: none; animation-timing-function: linear; }
  54% { transform: none; animation-timing-function: cubic-bezier(.35, .15, .65, .9); }
  97%, 100% { transform: translate(0px, -20px); }
}
@keyframes la-castle-night-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.11% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-castle-window-0 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  9% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 100% { transform: none; }
}
@keyframes la-castle-window-1 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  13% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-castle-window-2 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  18% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25%, 100% { transform: none; }
}
@keyframes la-castle-window-3 {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  23% { transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 100% { transform: none; }
}
@keyframes la-castle-gate {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  29% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-castle .la-castle__fx-night, .la-castle .la-castle__w0, .la-castle .la-castle__w1, .la-castle .la-castle__w2, .la-castle .la-castle__w3, .la-castle .la-castle__gate { animation: none !important; } }
`

export function CastleIcon({ size = 24, animate, className, ...props }: CastleIconProps) {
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
      className={`la-castle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-castle-lights-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g fill="#000" stroke="none">
            <path className="la-castle__w0" d="M8.6 9.4V7.6a1 1 0 0 1 2 0v1.8z" />
            <path className="la-castle__w1" d="M13.4 9.4V7.6a1 1 0 0 1 2 0v1.8z" />
            <path className="la-castle__w2" d="M4.5 17.4v-2.5a1.3 1.3 0 0 1 2.6 0v2.5z" />
            <path className="la-castle__w3" d="M16.9 17.4v-2.5a1.3 1.3 0 0 1 2.6 0v2.5z" />
            <path className="la-castle__gate" d="M10 22v-4a2 2 0 0 1 4 0v4z" />
          </g>
        </mask>
        <clipPath id={`la-castle-walls-${uid}`}>
          <path d="M6 5h12v6h4v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8h4z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-castle-lights-${uid})`}>
        <g clipPath={`url(#la-castle-walls-${uid})`}>
          <path className="la-castle__fx-night" fill="currentColor" stroke="none" d="M0 2h24v20H0z" />
        </g>
      </g>
      <path d="M10 5V3" />
      <path d="M14 5V3" />
      <path d="M15 21v-3a3 3 0 0 0-6 0v3" />
      <path d="M18 3v8" />
      <path d="M18 5H6" />
      <path d="M22 11H2" />
      <path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9" />
      <path d="M6 3v8" />
    </svg>
  )
}

export default CastleIcon
