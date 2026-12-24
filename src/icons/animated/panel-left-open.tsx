import { type SVGProps, useId } from 'react'

export interface PanelLeftOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open up: the panel is slammed shut into the left wall, the chevron ducks back to it, takes hold and hauls it out like a drawer, wide open and
// solid black, and what is in it lights up in white, one line after the other; then it eases back to where it was and the ink runs out.
// Ink and divider move on the same keys; the lines are cut out of the ink with a mask.
const css = `
.la-panel-left-open .la-panel-left-open__fx-ink, .la-panel-left-open .la-panel-left-open__fx-line-0, .la-panel-left-open .la-panel-left-open__fx-line-1, .la-panel-left-open .la-panel-left-open__fx-line-2 { opacity: 0; }
.la-panel-left-open:hover .la-panel-left-open__knock, .la-panel-left-open.la-on .la-panel-left-open__knock { animation: la-panel-left-open-knock 1.3s both; }
.la-panel-left-open:hover .la-panel-left-open__divider, .la-panel-left-open.la-on .la-panel-left-open__divider { animation: la-panel-left-open-divider 1.3s both; }
.la-panel-left-open:hover .la-panel-left-open__chevron, .la-panel-left-open.la-on .la-panel-left-open__chevron { animation: la-panel-left-open-chevron 1.3s both; }
.la-panel-left-open:hover .la-panel-left-open__fx-ink, .la-panel-left-open.la-on .la-panel-left-open__fx-ink { animation: la-panel-left-open-ink 1.3s both; }
.la-panel-left-open:hover .la-panel-left-open__fx-line-0, .la-panel-left-open.la-on .la-panel-left-open__fx-line-0 { animation: la-panel-left-open-line-0 1.3s both; }
.la-panel-left-open:hover .la-panel-left-open__fx-line-1, .la-panel-left-open.la-on .la-panel-left-open__fx-line-1 { animation: la-panel-left-open-line-1 1.3s both; }
.la-panel-left-open:hover .la-panel-left-open__fx-line-2, .la-panel-left-open.la-on .la-panel-left-open__fx-line-2 { animation: la-panel-left-open-line-2 1.3s both; }
@keyframes la-panel-left-open-knock {
  0%, 13% { transform: none; animation-timing-function: steps(1, end); }
  13.08% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.62%, 100% { transform: none; }
}
@keyframes la-panel-left-open-divider {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.08%, 22.31% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { transform: none; }
}
@keyframes la-panel-left-open-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.38%, 22.31% { transform: translateX(-6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { transform: none; }
}
@keyframes la-panel-left-open-ink {
  0% { opacity: 0; d: path('M3 3 3 3 3 21 3 21z'); animation-timing-function: steps(1, end); }
  22.31% { opacity: 1; d: path('M3 3 3 3 3 21 3 21z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.15%, 73.85% { opacity: 1; d: path('M3 3 12.6 3 12.6 21 3 21z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92% { opacity: 1; d: path('M3 3 9 3 9 21 3 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.38% { opacity: 1; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: steps(1, end); }
  95.46%, 100% { opacity: 0; d: path('M3 3 3 3 3 21 3 21z'); }
}
@keyframes la-panel-left-open-line-0 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08%, 76.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.23%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-left-open-line-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 76.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.23%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-left-open-line-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  46.92% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.92%, 76.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  76.23%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left-open .la-panel-left-open__knock, .la-panel-left-open .la-panel-left-open__divider, .la-panel-left-open .la-panel-left-open__chevron, .la-panel-left-open .la-panel-left-open__fx-ink, .la-panel-left-open .la-panel-left-open__fx-line-0, .la-panel-left-open .la-panel-left-open__fx-line-1, .la-panel-left-open .la-panel-left-open__fx-line-2 { animation: none !important; } }
`

export function PanelLeftOpenIcon({ size = 24, animate, className, ...props }: PanelLeftOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-left-open-frame-${uid}`
  const linesId = `la-panel-left-open-lines-${uid}`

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
      className={`la-panel-left-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
            <path className="la-panel-left-open__fx-line-0" pathLength={1} d="M5.9 7H10.2" />
            <path className="la-panel-left-open__fx-line-1" pathLength={1} d="M5.9 11H10.2" />
            <path className="la-panel-left-open__fx-line-2" pathLength={1} d="M5.9 15H9" />
          </g>
        </mask>
      </defs>
      <g className="la-panel-left-open__knock">
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${linesId})`}>
            <path className="la-panel-left-open__fx-ink" fill="currentColor" stroke="none" d="M3 3 9 3 9 21 3 21z" />
          </g>
          <path className="la-panel-left-open__divider" d="M9 3v18" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-left-open__chevron" d="m14 9 3 3-3 3" />
      </g>
    </svg>
  )
}

export default PanelLeftOpenIcon
