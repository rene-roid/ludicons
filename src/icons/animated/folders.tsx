import { useId, type SVGProps } from 'react'

export interface FoldersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copying files, the old way: the two folders move apart and the pages fly in an arc out of the one and into the other, one after the other, and then the folders slide together again.
const css = `
.la-folders { overflow: visible; }
.la-folders__fx-back, .la-folders__fx-p1, .la-folders__fx-p2 { opacity: 0; }
.la-folders__fx-p1-sheet, .la-folders__fx-p2-sheet { transform-box: view-box; transform-origin: 19.5px 9px; }
.la-folders:hover .la-folders__front, .la-folders.la-on .la-folders__front { animation: la-folders-front 1.2s both; }
.la-folders:hover .la-folders__front-hole, .la-folders.la-on .la-folders__front-hole { animation: la-folders-front 1.2s both; }
.la-folders:hover .la-folders__back, .la-folders.la-on .la-folders__back { animation: la-folders-swap 1.2s steps(1, end) both; }
.la-folders:hover .la-folders__fx-back, .la-folders.la-on .la-folders__fx-back { animation: la-folders-back 1.2s both; }
.la-folders:hover .la-folders__back-hole, .la-folders.la-on .la-folders__back-hole { animation: la-folders-back-hole 1.2s both; }
.la-folders:hover .la-folders__fx-p1, .la-folders.la-on .la-folders__fx-p1 { animation: la-folders-over-1 1.2s both; }
.la-folders:hover .la-folders__fx-p1-sheet, .la-folders.la-on .la-folders__fx-p1-sheet { animation: la-folders-arc-1 1.2s both; }
.la-folders:hover .la-folders__fx-p2, .la-folders.la-on .la-folders__fx-p2 { animation: la-folders-over-2 1.2s both; }
.la-folders:hover .la-folders__fx-p2-sheet, .la-folders.la-on .la-folders__fx-p2-sheet { animation: la-folders-arc-2 1.2s both; }
@keyframes la-folders-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  16%, 76% { transform: translate(2.5px, 0); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-folders-swap {
  0% { opacity: 1; }
  2% { opacity: 0; }
  95%, 100% { opacity: 1; }
}
@keyframes la-folders-back {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  2% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  16%, 76% { transform: translate(-3px, 2px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  95%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folders-back-hole {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  16%, 76% { transform: translate(-3px, 2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-folders-over-1 {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  13% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  47% { transform: translateX(-16px); opacity: 1; animation-timing-function: steps(1, end); }
  47.1%, 100% { transform: translateX(-16px); opacity: 0; }
}
@keyframes la-folders-arc-1 {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  28% { transform: translateY(-14px) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  47%, 100% { transform: translateY(7px); }
}
@keyframes la-folders-over-2 {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  34% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  68% { transform: translateX(-16px); opacity: 1; animation-timing-function: steps(1, end); }
  68.1%, 100% { transform: translateX(-16px); opacity: 0; }
}
@keyframes la-folders-arc-2 {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  49% { transform: translateY(-14px) rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, .8, .5); }
  68%, 100% { transform: translateY(7px); }
}
@media (prefers-reduced-motion: reduce) { .la-folders .la-folders__front, .la-folders .la-folders__front-hole, .la-folders .la-folders__back, .la-folders .la-folders__fx-back, .la-folders .la-folders__back-hole, .la-folders .la-folders__fx-p1, .la-folders .la-folders__fx-p1-sheet, .la-folders .la-folders__fx-p2, .la-folders .la-folders__fx-p2-sheet { animation: none !important; } }
`

export function FoldersIcon({ size = 24, animate, className, ...props }: FoldersIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-folders-under-${uid}`
  const insideId = `la-folders-inside-${uid}`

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
      className={`la-folders${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={underId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <path className="la-folders__front-hole" d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" fill="black" stroke="black" strokeWidth={4.6} />
        </mask>
        <mask id={insideId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <path className="la-folders__front-hole" d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" fill="black" />
          <path className="la-folders__back-hole" d="M15 10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${insideId})`} fill="currentColor" strokeWidth={1}>
        <g className="la-folders__fx-p1">
          <path className="la-folders__fx-p1-sheet" d="M17 6h3l2 2v4h-5z" />
        </g>
        <g className="la-folders__fx-p2">
          <path className="la-folders__fx-p2-sheet" d="M17 6h3l2 2v4h-5z" />
        </g>
      </g>
      <g mask={`url(#${underId})`}>
        <path className="la-folders__fx-back" d="M15 10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" />
      </g>
      <path className="la-folders__back" d="M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1" />
      <path className="la-folders__front" d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" />
    </svg>
  )
}

export default FoldersIcon
