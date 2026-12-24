import { type SVGProps, useId } from 'react'

export interface PointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One, two, three, four, five: the pointing finger is one, and the others shoot up beside it, two, three, four, and with the thumb that makes five: the
// whole open hand turns to solid ink, high five! Then the fingers fold down again, one after the other, until only the pointing one is left.
// Each finger grows by its own path; white lines part the fingers while the hand is solid.
const css = `
.la-pointer .la-pointer__fx-solid, .la-pointer .la-pointer__fx-gaps { opacity: 0; }
.la-pointer .la-pointer__hand { transform-box: view-box; transform-origin: 12px 22px; }
.la-pointer:hover .la-pointer__mid, .la-pointer.la-on .la-pointer__mid { animation: la-pointer-mid 1.45s both; }
.la-pointer:hover .la-pointer__ring, .la-pointer.la-on .la-pointer__ring { animation: la-pointer-ring 1.45s both; }
.la-pointer:hover .la-pointer__pinky, .la-pointer.la-on .la-pointer__pinky { animation: la-pointer-pinky 1.45s both; }
.la-pointer:hover .la-pointer__fx-solid, .la-pointer.la-on .la-pointer__fx-solid, .la-pointer:hover .la-pointer__fx-gaps, .la-pointer.la-on .la-pointer__fx-gaps { animation: la-pointer-solid 1.45s both; }
.la-pointer:hover .la-pointer__hand, .la-pointer.la-on .la-pointer__hand { animation: la-pointer-hand 1.45s both; }
@keyframes la-pointer-mid {
  0%, 10.34% { d: path('M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.31%, 85.52% { d: path('M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v6'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.48%, 100% { d: path('M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1'); }
}
@keyframes la-pointer-ring {
  0%, 22.76% { d: path('M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.72%, 80% { d: path('M18 11v-6a2 2 0 0 0-2-2 2 2 0 0 0-2 2'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.97%, 100% { d: path('M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2'); }
}
@keyframes la-pointer-pinky {
  0%, 35.17% { d: path('M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.14%, 74.48% { d: path('M18 7.5a2 2 0 1 1 4 0v6.5a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.45%, 100% { d: path('M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'); }
}
@keyframes la-pointer-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  49.66% { opacity: 1; animation-timing-function: steps(1, end); }
  72.41%, 100% { opacity: 0; }
}
@keyframes la-pointer-hand {
  0%, 44.14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.97% { transform: translateY(.8px) scale(.97); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pointer .la-pointer__mid, .la-pointer .la-pointer__ring, .la-pointer .la-pointer__pinky, .la-pointer .la-pointer__fx-solid, .la-pointer .la-pointer__fx-gaps, .la-pointer .la-pointer__hand { animation: none !important; } }
`

export function PointerIcon({ size = 24, animate, className, ...props }: PointerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const fingersId = `la-pointer-fingers-${uid}`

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
        <mask id={fingersId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-pointer__fx-gaps" stroke="black" strokeWidth={1.1} d="M10 5.5V11M14 5.5V11M18 7.5V11.5" />
        </mask>
      </defs>
      <g className="la-pointer__hand">
        <g mask={`url(#${fingersId})`}>
          <path className="la-pointer__fx-solid" fill="currentColor" stroke="none" d="M6 15V4a2 2 0 0 1 4 0 2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v2.5a2 2 0 0 1 4 0V14a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82z" />
          <path d="M22 14a8 8 0 0 1-8 8" />
          <path className="la-pointer__ring" d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
          <path className="la-pointer__mid" d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
          <path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
          <path className="la-pointer__pinky" d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </g>
      </g>
    </svg>
  )
}

export default PointerIcon
