import { useId, type SVGProps } from 'react'

export interface OctagonPauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playing, then paused: the two bars dance up and down like the bars of an equaliser, then both stop dead at the same
// height and the sign floods solid around them: paused. It holds, then the sign clears from the
// middle out.
const css = `
.la-octagon-pause__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-octagon-pause__fx-paint { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-pause__a, .la-octagon-pause__b { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-pause:hover .la-octagon-pause__a, .la-octagon-pause.la-on .la-octagon-pause__a { animation: la-octagon-pause-a 1.15s both; }
.la-octagon-pause:hover .la-octagon-pause__b, .la-octagon-pause.la-on .la-octagon-pause__b { animation: la-octagon-pause-b 1.15s both; }
@keyframes la-octagon-pause-a {
0% { transform: none; animation-timing-function: ease-in-out; }
12% { transform: scaleY(1.6); animation-timing-function: ease-in-out; }
25% { transform: scaleY(.45); animation-timing-function: ease-in-out; }
38% { transform: scaleY(1.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
47%, 100% { transform: none; }
}
@keyframes la-octagon-pause-b {
0% { transform: none; animation-timing-function: ease-in-out; }
12% { transform: scaleY(.45); animation-timing-function: ease-in-out; }
25% { transform: scaleY(1.6); animation-timing-function: ease-in-out; }
38% { transform: scaleY(.5); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
47%, 100% { transform: none; }
}
@keyframes la-octagon-pause-paint {
0%, 46.9% { opacity: 0; transform: scale(.15); }
47% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
55%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
96.1%, 100% { opacity: 0; transform: none; }
}
.la-octagon-pause:hover .la-octagon-pause__fx-paint, .la-octagon-pause.la-on .la-octagon-pause__fx-paint { animation: la-octagon-pause-paint 1.15s both; }
@keyframes la-octagon-pause-hole {
0%, 69% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
95%, 100% { transform: none; }
}
.la-octagon-pause:hover .la-octagon-pause__hole, .la-octagon-pause.la-on .la-octagon-pause__hole { animation: la-octagon-pause-hole 1.15s both; }
@media (prefers-reduced-motion: reduce) { .la-octagon-pause .la-octagon-pause__a, .la-octagon-pause .la-octagon-pause__b, .la-octagon-pause .la-octagon-pause__fx-paint, .la-octagon-pause .la-octagon-pause__hole { animation: none !important; } }
`

export function OctagonPauseIcon({ size = 24, animate, className, ...props }: OctagonPauseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const paperId = `la-octagon-pause-paper-${uid}`
  const inkId = `la-octagon-pause-ink-${uid}`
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
      className={`la-octagon-pause${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the red floods the sign and the symbol swaps ink with it wherever they meet */}
        <mask id={paperId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" className="la-octagon-pause__b" d="M14 15V9" />
          <path stroke="#000" className="la-octagon-pause__a" d="M10 15V9" />
          <path className="la-octagon-pause__hole" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#000" stroke="none" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-octagon-pause__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#000" stroke="none" />
          <path className="la-octagon-pause__hole" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${paperId})`}>
        <path className="la-octagon-pause__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${inkId})`}>
        <path className="la-octagon-pause__b" d="M14 15V9" />
        <path className="la-octagon-pause__a" d="M10 15V9" />
      </g>
      <path className="la-octagon-pause__sign" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
    </svg>
  )
}

export default OctagonPauseIcon
