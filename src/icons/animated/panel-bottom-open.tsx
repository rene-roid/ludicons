import { type SVGProps, useId } from 'react'

export interface PanelBottomOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open up: the panel is slammed shut into the floor, the chevron ducks back to it, takes hold and hauls it out like a drawer, wide open and
// solid black, and what is in it lights up in white, one line after the other; then it eases back to where it was and the ink runs out.
// Ink and divider move on the same keys; the lines are cut out of the ink with a mask.
const css = `
.la-panel-bottom-open .la-panel-bottom-open__fx-ink, .la-panel-bottom-open .la-panel-bottom-open__fx-line-0, .la-panel-bottom-open .la-panel-bottom-open__fx-line-1 { opacity: 0; }
.la-panel-bottom-open:hover .la-panel-bottom-open__knock, .la-panel-bottom-open.la-on .la-panel-bottom-open__knock { animation: la-panel-bottom-open-knock 1.3s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__divider, .la-panel-bottom-open.la-on .la-panel-bottom-open__divider { animation: la-panel-bottom-open-divider 1.3s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__chevron, .la-panel-bottom-open.la-on .la-panel-bottom-open__chevron { animation: la-panel-bottom-open-chevron 1.3s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__fx-ink, .la-panel-bottom-open.la-on .la-panel-bottom-open__fx-ink { animation: la-panel-bottom-open-ink 1.3s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__fx-line-0, .la-panel-bottom-open.la-on .la-panel-bottom-open__fx-line-0 { animation: la-panel-bottom-open-line-0 1.3s both; }
.la-panel-bottom-open:hover .la-panel-bottom-open__fx-line-1, .la-panel-bottom-open.la-on .la-panel-bottom-open__fx-line-1 { animation: la-panel-bottom-open-line-1 1.3s both; }
@keyframes la-panel-bottom-open-knock {
  0%, 13% { transform: none; animation-timing-function: steps(1, end); }
  13.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.62%, 100% { transform: none; }
}
@keyframes la-panel-bottom-open-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.08%, 22.31% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { transform: none; }
}
@keyframes la-panel-bottom-open-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.38%, 22.31% { transform: translateY(6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { transform: none; }
}
@keyframes la-panel-bottom-open-ink {
  0% { opacity: 0; d: path('M3 21 3 21 21 21 21 21z'); animation-timing-function: steps(1, end); }
  22.31% { opacity: 1; d: path('M3 21 3 21 21 21 21 21z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { opacity: 1; d: path('M3 21 3 11.4 21 11.4 21 21z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92% { opacity: 1; d: path('M3 21 3 15 21 15 21 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.38% { opacity: 1; d: path('M3 21 3 15 3.2 15 3.2 21z'); animation-timing-function: steps(1, end); }
  95.46%, 100% { opacity: 0; d: path('M3 21 3 21 21 21 21 21z'); }
}
@keyframes la-panel-bottom-open-line-0 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08%, 76.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.23%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-bottom-open-line-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 76.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.23%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom-open .la-panel-bottom-open__knock, .la-panel-bottom-open .la-panel-bottom-open__divider, .la-panel-bottom-open .la-panel-bottom-open__chevron, .la-panel-bottom-open .la-panel-bottom-open__fx-ink, .la-panel-bottom-open .la-panel-bottom-open__fx-line-0, .la-panel-bottom-open .la-panel-bottom-open__fx-line-1 { animation: none !important; } }
`

export function PanelBottomOpenIcon({ size = 24, animate, className, ...props }: PanelBottomOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-bottom-open-frame-${uid}`
  const linesId = `la-panel-bottom-open-lines-${uid}`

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
      className={`la-panel-bottom-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
            <path className="la-panel-bottom-open__fx-line-0" pathLength={1} d="M7 14.6h10" />
            <path className="la-panel-bottom-open__fx-line-1" pathLength={1} d="M7 17.8h6" />
          </g>
        </mask>
      </defs>
      <g className="la-panel-bottom-open__knock">
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${linesId})`}>
            <path className="la-panel-bottom-open__fx-ink" fill="currentColor" stroke="none" d="M3 21 3 15 21 15 21 21z" />
          </g>
          <path className="la-panel-bottom-open__divider" d="M3 15h18" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-bottom-open__chevron" d="m9 10 3-3 3 3" />
      </g>
    </svg>
  )
}

export default PanelBottomOpenIcon
