import { useId, type SVGProps } from 'react'

export interface OctagonExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: the mark crouches and jumps up, and the sign floods solid around it from the middle; the mark comes
// down again, the sign stays lit for a beat, and it clears from the middle out.
const css = `
.la-octagon-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-octagon-exclamation-point__fx-paint { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-exclamation-point:hover .la-octagon-exclamation-point__mark, .la-octagon-exclamation-point.la-on .la-octagon-exclamation-point__mark { animation: la-octagon-exclamation-point-jump 1.15s both; }
@keyframes la-octagon-exclamation-point-jump {
0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
13% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
30%, 42% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
64%, 100% { transform: none; }
}
@keyframes la-octagon-exclamation-point-paint {
0%, 23.9% { opacity: 0; transform: scale(.02); }
24% { opacity: 1; transform: scale(.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
42%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
96.1%, 100% { opacity: 0; transform: none; }
}
.la-octagon-exclamation-point:hover .la-octagon-exclamation-point__fx-paint, .la-octagon-exclamation-point.la-on .la-octagon-exclamation-point__fx-paint { animation: la-octagon-exclamation-point-paint 1.15s both; }
@keyframes la-octagon-exclamation-point-hole {
0%, 69% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
95%, 100% { transform: none; }
}
.la-octagon-exclamation-point:hover .la-octagon-exclamation-point__hole, .la-octagon-exclamation-point.la-on .la-octagon-exclamation-point__hole { animation: la-octagon-exclamation-point-hole 1.15s both; }
@media (prefers-reduced-motion: reduce) { .la-octagon-exclamation-point .la-octagon-exclamation-point__mark, .la-octagon-exclamation-point .la-octagon-exclamation-point__fx-paint, .la-octagon-exclamation-point .la-octagon-exclamation-point__hole { animation: none !important; } }
`

export function OctagonExclamationPointIcon({ size = 24, animate, className, ...props }: OctagonExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const paperId = `la-octagon-exclamation-point-paper-${uid}`
  const inkId = `la-octagon-exclamation-point-ink-${uid}`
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
      className={`la-octagon-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the red floods the sign and the symbol swaps ink with it wherever they meet */}
        <mask id={paperId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-octagon-exclamation-point__mark"><path stroke="#000" d="M12 16h.01" /><path stroke="#000" d="M12 8v4" /></g>
          <path className="la-octagon-exclamation-point__hole" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#000" stroke="none" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-octagon-exclamation-point__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#000" stroke="none" />
          <path className="la-octagon-exclamation-point__hole" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${paperId})`}>
        <path className="la-octagon-exclamation-point__fx-paint" d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#${inkId})`}>
        <g className="la-octagon-exclamation-point__mark"><path d="M12 16h.01" /><path d="M12 8v4" /></g>
      </g>
      <path className="la-octagon-exclamation-point__sign" d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z" />
    </svg>
  )
}

export default OctagonExclamationPointIcon
