import { useId, type SVGProps } from 'react'

export interface OctagonXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the X lifts off the sign, tilted, and slams back down; the blow knocks the sign down a pixel and floods it
// solid from under the X, which is left standing in white. The paint clears from the middle out.
const css = `
.la-octagon-x__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-octagon-x__fx-paint { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-x__x { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-x:hover .la-octagon-x__x, .la-octagon-x.la-on .la-octagon-x__x { animation: la-octagon-x-slam 1.15s both; }
.la-octagon-x:hover .la-octagon-x__sign, .la-octagon-x.la-on .la-octagon-x__sign { animation: la-octagon-x-jolt 1.15s both; }
@keyframes la-octagon-x-slam {
0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
18%, 24% { transform: translate(.8px, -2.4px) rotate(32deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
32%, 100% { transform: none; }
}
@keyframes la-octagon-x-jolt {
0%, 32% { transform: none; animation-timing-function: step-end; }
32.1% { transform: translateY(1px); }
40% { transform: translateY(1px); animation-timing-function: ease-out; }
54%, 100% { transform: none; }
}
@keyframes la-octagon-x-paint {
0%, 31.9% { opacity: 0; transform: scale(.15); }
32% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
39%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
96.1%, 100% { opacity: 0; transform: none; }
}
.la-octagon-x:hover .la-octagon-x__fx-paint, .la-octagon-x.la-on .la-octagon-x__fx-paint { animation: la-octagon-x-paint 1.15s both; }
@keyframes la-octagon-x-hole {
0%, 69% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
95%, 100% { transform: none; }
}
.la-octagon-x:hover .la-octagon-x__hole, .la-octagon-x.la-on .la-octagon-x__hole { animation: la-octagon-x-hole 1.15s both; }
@media (prefers-reduced-motion: reduce) { .la-octagon-x .la-octagon-x__x, .la-octagon-x .la-octagon-x__sign, .la-octagon-x .la-octagon-x__fx-paint, .la-octagon-x .la-octagon-x__hole { animation: none !important; } }
`

export function OctagonXIcon({ size = 24, animate, className, ...props }: OctagonXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const paperId = `la-octagon-x-paper-${uid}`
  const inkId = `la-octagon-x-ink-${uid}`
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
      className={`la-octagon-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the red floods the sign and the symbol swaps ink with it wherever they meet */}
        <mask id={paperId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-octagon-x__x"><path stroke="#000" d="m15 9-6 6" /><path stroke="#000" d="m9 9 6 6" /></g>
          <path className="la-octagon-x__hole" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#000" stroke="none" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-octagon-x__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#000" stroke="none" />
          <path className="la-octagon-x__hole" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${paperId})`}>
        <path className="la-octagon-x__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${inkId})`}>
        <g className="la-octagon-x__x"><path d="m15 9-6 6" /><path d="m9 9 6 6" /></g>
      </g>
      <path className="la-octagon-x__sign" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
    </svg>
  )
}

export default OctagonXIcon
