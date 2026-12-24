import { type SVGProps, useId } from 'react'

export interface TrashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good shot: the lid flips up on its hinge, a crumpled ball of paper is lobbed over the rim, drops in, and the lid
// slams on a bin that is now full, solid to the top. Then it is emptied. While the lid is up an fx rim closes the
// can (base of trash-*).
const css = `
.la-trash { overflow: visible; }
.la-trash .la-trash__lid { transform-box: view-box; transform-origin: 21px 6px; }
.la-trash .la-trash__fx-rim { opacity: 0; }
.la-trash .la-trash__fx-litter { opacity: 0; }
.la-trash .la-trash__fx-litter-spin { transform-origin: 0 0; }
.la-trash .la-trash__fx-ink { opacity: 0; }
.la-trash:hover .la-trash__lid, .la-trash.la-on .la-trash__lid { animation: la-trash-lid 1.15s both; }
.la-trash:hover .la-trash__fx-rim, .la-trash.la-on .la-trash__fx-rim { animation: la-trash-rim-show 1.15s both; }
.la-trash:hover .la-trash__can, .la-trash.la-on .la-trash__can { animation: la-trash-slam 1.15s both; }
.la-trash:hover .la-trash__fx-litter-toss, .la-trash.la-on .la-trash__fx-litter-toss { animation: la-trash-toss 1.15s both; }
.la-trash:hover .la-trash__fx-litter-arc, .la-trash.la-on .la-trash__fx-litter-arc { animation: la-trash-arc 1.15s both; }
.la-trash:hover .la-trash__fx-litter-spin, .la-trash.la-on .la-trash__fx-litter-spin { animation: la-trash-spin 1.15s both; }
.la-trash:hover .la-trash__fx-litter, .la-trash.la-on .la-trash__fx-litter { animation: la-trash-litter-show 1.15s both; }
.la-trash:hover .la-trash__level, .la-trash.la-on .la-trash__level { animation: la-trash-fill 1.15s both; }
.la-trash:hover .la-trash__fx-ink, .la-trash.la-on .la-trash__fx-ink { animation: la-trash-ink-show 1.15s both; }
@keyframes la-trash-lid {
  0% { transform: none; animation-timing-function: linear; }
  3.48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: rotate(48deg); animation-timing-function: linear; }
  45.22% { transform: rotate(48deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.26%, 100% { transform: none; }
}
@keyframes la-trash-rim-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.91% { opacity: 1; animation-timing-function: steps(1, end); }
  58.43%, 100% { opacity: 0; }
}
@keyframes la-trash-slam {
  0% { transform: none; animation-timing-function: linear; }
  58.26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62.61% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-trash-toss {
  0% { transform: translate(-1.6px, 11px); animation-timing-function: linear; }
  9.57% { transform: translate(-1.6px, 11px); animation-timing-function: linear; }
  49.57%, 100% { transform: translate(9.6px, 11px); }
}
@keyframes la-trash-arc {
  0% { transform: none; animation-timing-function: linear; }
  9.57% { transform: none; animation-timing-function: cubic-bezier(.33, .67, .67, 1); }
  30.87% { transform: translate(0px, -13px); animation-timing-function: cubic-bezier(.33, 0, .67, .33); }
  49.57%, 100% { transform: translate(0px, -1px); }
}
@keyframes la-trash-spin {
  0% { transform: scale(.3); animation-timing-function: linear; }
  5.22% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.3% { transform: rotate(-20deg); animation-timing-function: linear; }
  49.57%, 100% { transform: rotate(250deg); }
}
@keyframes la-trash-litter-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.22% { opacity: 1; animation-timing-function: steps(1, end); }
  49.57%, 100% { opacity: 0; }
}
@keyframes la-trash-fill {
  0% { transform: none; animation-timing-function: linear; }
  48.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.87% { transform: translate(0px, -16px); animation-timing-function: linear; }
  77.39% { transform: translate(0px, -16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78%, 100% { transform: none; }
}
@keyframes la-trash-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.26% { opacity: 1; animation-timing-function: steps(1, end); }
  94.96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-trash .la-trash__lid, .la-trash .la-trash__fx-rim, .la-trash .la-trash__can, .la-trash .la-trash__fx-litter-toss, .la-trash .la-trash__fx-litter-arc, .la-trash .la-trash__fx-litter-spin, .la-trash .la-trash__fx-litter, .la-trash .la-trash__level, .la-trash .la-trash__fx-ink { animation: none !important; } }
`

export function TrashIcon({ size = 24, animate, className, ...props }: TrashIconProps) {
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
      className={`la-trash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-trash-open-${uid}`}>
          <path d="M-12-14h48V5.5H4V24h-16z" />
        </clipPath>
        <clipPath id={`la-trash-ink-${uid}`}>
          <path className="la-trash__level" d="M4 22h16v16H4z" />
        </clipPath>
        <clipPath id={`la-trash-dry-${uid}`}>
          <path className="la-trash__level" d="M4 6h16v16H4z" />
        </clipPath>
        <mask id={`la-trash-bars-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" d="M10 11v6M14 11v6" />
        </mask>
        <mask id={`la-trash-crease-${uid}`} maskUnits="userSpaceOnUse" x="-5" y="-5" width="10" height="10">
          <path fill="#fff" stroke="none" d="M-5-5H5V5H-5z" />
          <path stroke="#000" strokeWidth={1} d="M-2-.7-.5-1.3.5.1 2.1-.6M-1.1 1.4.2 1.7 1.2 1.1" />
        </mask>
      </defs>
      <g className="la-trash__fx-litter" clipPath={`url(#la-trash-open-${uid})`}>
        <g className="la-trash__fx-litter-toss">
          <g className="la-trash__fx-litter-arc">
            <g className="la-trash__fx-litter-spin" mask={`url(#la-trash-crease-${uid})`}>
              <path className="la-trash__fx-litter-ball" fill="currentColor" strokeWidth={1} d="M-1.9-2.6-.4-3.2 1.3-2.5 2.6-2.4 2.8-.6 3.3.9 1.9 2.2.9 3.2-.9 2.7-2.3 2.6-2.7.9-3.3-.7z" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-trash__can">
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        <g clipPath={`url(#la-trash-dry-${uid})`}>
          <path d="M10 11v6" />
          <path d="M14 11v6" />
        </g>
        <g clipPath={`url(#la-trash-ink-${uid})`}>
          <path className="la-trash__fx-ink" mask={`url(#la-trash-bars-${uid})`} fill="currentColor" stroke="none" d="M5 6h14v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
        </g>
        <path className="la-trash__fx-rim" d="M5 6h14" />
        <g className="la-trash__lid">
          <path d="M3 6h18" />
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </g>
      </g>
    </svg>
  )
}

export default TrashIcon
