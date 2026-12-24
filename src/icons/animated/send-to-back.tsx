import { type SVGProps, useId } from 'react'

export interface SendToBackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shuffled to the bottom: the middle card turns solid and is slapped down on top of the other two, then it is pulled
// off the pile and pushed back in between them, underneath, knocking them apart.
const css = `
.la-send-to-back__fx-top, .la-send-to-back__fx-under { opacity: 0; }
.la-send-to-back__face { transform-box: fill-box; transform-origin: center; }
.la-send-to-back:hover .la-send-to-back__card, .la-send-to-back.la-on .la-send-to-back__card { animation: la-send-to-back-card 1.15s both; }
.la-send-to-back:hover .la-send-to-back__a, .la-send-to-back.la-on .la-send-to-back__a { animation: la-send-to-back-a 1.15s both; }
.la-send-to-back:hover .la-send-to-back__b, .la-send-to-back.la-on .la-send-to-back__b { animation: la-send-to-back-b 1.15s both; }
.la-send-to-back:hover .la-send-to-back__fx-under, .la-send-to-back.la-on .la-send-to-back__fx-under { animation: la-send-to-back-under 1.15s both; }
.la-send-to-back:hover .la-send-to-back__fx-top, .la-send-to-back.la-on .la-send-to-back__fx-top { animation: la-send-to-back-top 1.15s both; }
.la-send-to-back:hover .la-send-to-back__face, .la-send-to-back.la-on .la-send-to-back__face { animation: la-send-to-back-face 1.15s both; }
@keyframes la-send-to-back-card {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.74% { opacity: 0; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 1; }
}
@keyframes la-send-to-back-a {
  0%, 14.78% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.26% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.57% { transform: none; }
  66.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.43% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.22%, 100% { transform: none; }
}
@keyframes la-send-to-back-b {
  0%, 14.78% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.26% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.57% { transform: none; }
  66.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.43% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.22%, 100% { transform: none; }
}
@keyframes la-send-to-back-under {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  13.04% { opacity: 0; animation-timing-function: steps(1, end); }
  53.48%, 100% { opacity: 1; }
}
@keyframes la-send-to-back-top {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.74% { opacity: 1; transform: none; }
  29.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.83% { opacity: 1; transform: translate(6px, -6px); }
  53.04% { opacity: 1; transform: translate(6px, -6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.09% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-send-to-back-face {
  0%, 1.74% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.17% { transform: scale(0); }
  76.52% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78%, 100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) { .la-send-to-back .la-send-to-back__card, .la-send-to-back .la-send-to-back__a, .la-send-to-back .la-send-to-back__b, .la-send-to-back .la-send-to-back__fx-under, .la-send-to-back .la-send-to-back__fx-top, .la-send-to-back .la-send-to-back__face { animation: none !important; } }
`

export function SendToBackIcon({ size = 24, animate, className, ...props }: SendToBackIconProps) {
  const id = `la-send-to-back-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-send-to-back${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-pile`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path className="la-send-to-back__fx-under" d="M4 2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM16 14h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" fill="#000" stroke="#000" strokeWidth={5} />
        </mask>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="5" y="5" width="14" height="14">
          <rect x="5" y="5" width="14" height="14" fill="#fff" stroke="none" />
          <rect className="la-send-to-back__face" x="8" y="8" width="8" height="8" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-send-to-back__card">
        <path d="M7 14v1a2 2 0 0 0 2 2h1" />
        <path d="M14 7h1a2 2 0 0 1 2 2v1" />
      </g>
      <g mask={`url(#${id}-pile)`}>
        <g className="la-send-to-back__fx-top">
          <rect className="la-send-to-back__fx-top-card" mask={`url(#${id}-face)`} x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />
        </g>
      </g>
      <rect className="la-send-to-back__a" x="2" y="2" width="8" height="8" rx="2" />
      <rect className="la-send-to-back__b" x="14" y="14" width="8" height="8" rx="2" />
    </svg>
  )
}

export default SendToBackIcon
