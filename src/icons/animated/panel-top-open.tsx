import { type SVGProps, useId } from 'react'

export interface PanelTopOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open up: the panel is slammed shut into the ceiling, the chevron ducks back to it, takes hold and hauls it out like a drawer, wide open and
// solid black, and what is in it lights up in white, one line after the other; then it eases back to where it was and the ink runs out.
// Ink and divider move on the same keys; the lines are cut out of the ink with a mask.
const css = `
.la-panel-top-open .la-panel-top-open__fx-ink, .la-panel-top-open .la-panel-top-open__fx-line-0, .la-panel-top-open .la-panel-top-open__fx-line-1 { opacity: 0; }
.la-panel-top-open:hover .la-panel-top-open__knock, .la-panel-top-open.la-on .la-panel-top-open__knock { animation: la-panel-top-open-knock 1.3s both; }
.la-panel-top-open:hover .la-panel-top-open__divider, .la-panel-top-open.la-on .la-panel-top-open__divider { animation: la-panel-top-open-divider 1.3s both; }
.la-panel-top-open:hover .la-panel-top-open__chevron, .la-panel-top-open.la-on .la-panel-top-open__chevron { animation: la-panel-top-open-chevron 1.3s both; }
.la-panel-top-open:hover .la-panel-top-open__fx-ink, .la-panel-top-open.la-on .la-panel-top-open__fx-ink { animation: la-panel-top-open-ink 1.3s both; }
.la-panel-top-open:hover .la-panel-top-open__fx-line-0, .la-panel-top-open.la-on .la-panel-top-open__fx-line-0 { animation: la-panel-top-open-line-0 1.3s both; }
.la-panel-top-open:hover .la-panel-top-open__fx-line-1, .la-panel-top-open.la-on .la-panel-top-open__fx-line-1 { animation: la-panel-top-open-line-1 1.3s both; }
@keyframes la-panel-top-open-knock {
  0%, 13% { transform: none; animation-timing-function: steps(1, end); }
  13.08% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.62%, 100% { transform: none; }
}
@keyframes la-panel-top-open-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.08%, 22.31% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { transform: none; }
}
@keyframes la-panel-top-open-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.38%, 22.31% { transform: translateY(-6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { transform: none; }
}
@keyframes la-panel-top-open-ink {
  0% { opacity: 0; d: path('M3 3 3 3 21 3 21 3z'); animation-timing-function: steps(1, end); }
  22.31% { opacity: 1; d: path('M3 3 3 3 21 3 21 3z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { opacity: 1; d: path('M3 3 3 12.6 21 12.6 21 3z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92% { opacity: 1; d: path('M3 3 3 9 21 9 21 3z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.38% { opacity: 1; d: path('M3 3 3 9 3.2 9 3.2 3z'); animation-timing-function: steps(1, end); }
  95.46%, 100% { opacity: 0; d: path('M3 3 3 3 21 3 21 3z'); }
}
@keyframes la-panel-top-open-line-0 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08%, 76.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.23%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-top-open-line-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 76.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.23%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top-open .la-panel-top-open__knock, .la-panel-top-open .la-panel-top-open__divider, .la-panel-top-open .la-panel-top-open__chevron, .la-panel-top-open .la-panel-top-open__fx-ink, .la-panel-top-open .la-panel-top-open__fx-line-0, .la-panel-top-open .la-panel-top-open__fx-line-1 { animation: none !important; } }
`

export function PanelTopOpenIcon({ size = 24, animate, className, ...props }: PanelTopOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-top-open-frame-${uid}`
  const linesId = `la-panel-top-open-lines-${uid}`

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
      className={`la-panel-top-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={linesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black" strokeWidth={1.8}>
            <path className="la-panel-top-open__fx-line-0" pathLength={1} d="M7 6.2h10" />
            <path className="la-panel-top-open__fx-line-1" pathLength={1} d="M7 9.4h6" />
          </g>
        </mask>
      </defs>
      <g className="la-panel-top-open__knock">
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${linesId})`}>
            <path className="la-panel-top-open__fx-ink" fill="currentColor" stroke="none" d="M3 3 3 9 21 9 21 3z" />
          </g>
          <path className="la-panel-top-open__divider" d="M3 9h18" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-top-open__chevron" d="m15 14-3 3-3-3" />
      </g>
    </svg>
  )
}

export default PanelTopOpenIcon
