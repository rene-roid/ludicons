import { useId, type SVGProps } from 'react'

export interface OctagonMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No entry: the minus draws itself in short, then punches out to both sides into the wide white bar of a no-entry
// sign, flooding the sign solid around it. It bars the way for a beat, then paint and bar draw back in.
const css = `
.la-octagon-minus__fx-paint { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-minus__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-minus:hover .la-octagon-minus__bar, .la-octagon-minus.la-on .la-octagon-minus__bar { animation: la-octagon-minus-bar 1.15s both; }
@keyframes la-octagon-minus-bar {
0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
18%, 23% { transform: scale(.45, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
33%, 79% { transform: scale(1.5, 2); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
92%, 100% { transform: none; }
}
@keyframes la-octagon-minus-paint {
0%, 22.9% { opacity: 0; transform: scale(.15); }
23% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
32%, 79% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
90% { opacity: 1; transform: scale(.15); }
90.1%, 100% { opacity: 0; transform: scale(.15); }
}
.la-octagon-minus:hover .la-octagon-minus__fx-paint, .la-octagon-minus.la-on .la-octagon-minus__fx-paint { animation: la-octagon-minus-paint 1.15s both; }
@media (prefers-reduced-motion: reduce) { .la-octagon-minus .la-octagon-minus__bar, .la-octagon-minus .la-octagon-minus__fx-paint { animation: none !important; } }
`

export function OctagonMinusIcon({ size = 24, animate, className, ...props }: OctagonMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const paperId = `la-octagon-minus-paper-${uid}`
  const inkId = `la-octagon-minus-ink-${uid}`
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
      className={`la-octagon-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the red floods the sign and the symbol swaps ink with it wherever they meet */}
        <mask id={paperId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" className="la-octagon-minus__bar" d="M8 12h8" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-octagon-minus__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${paperId})`}>
        <path className="la-octagon-minus__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${inkId})`}>
        <path className="la-octagon-minus__bar" d="M8 12h8" />
      </g>
      <path className="la-octagon-minus__sign" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
    </svg>
  )
}

export default OctagonMinusIcon
