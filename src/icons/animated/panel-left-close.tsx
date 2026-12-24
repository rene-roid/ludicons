import { type SVGProps, useId } from 'react'

export interface PanelLeftCloseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut it: ink runs into the panel and its lines light up in white, wide open and in the way; the chevron draws back, throws itself at it and
// slams it shut into the left wall, lines and all, so hard that the whole window jumps; then it is let out again to where it was.
// Ink and divider move on the same keys; the lines are cut out of the ink with a mask.
const css = `
.la-panel-left-close .la-panel-left-close__fx-ink, .la-panel-left-close .la-panel-left-close__fx-line-0, .la-panel-left-close .la-panel-left-close__fx-line-1, .la-panel-left-close .la-panel-left-close__fx-line-2 { opacity: 0; }
.la-panel-left-close:hover .la-panel-left-close__knock, .la-panel-left-close.la-on .la-panel-left-close__knock { animation: la-panel-left-close-knock 1.25s both; }
.la-panel-left-close:hover .la-panel-left-close__divider, .la-panel-left-close.la-on .la-panel-left-close__divider { animation: la-panel-left-close-divider 1.25s both; }
.la-panel-left-close:hover .la-panel-left-close__chevron, .la-panel-left-close.la-on .la-panel-left-close__chevron { animation: la-panel-left-close-chevron 1.25s both; }
.la-panel-left-close:hover .la-panel-left-close__fx-ink, .la-panel-left-close.la-on .la-panel-left-close__fx-ink { animation: la-panel-left-close-ink 1.25s both; }
.la-panel-left-close:hover .la-panel-left-close__fx-line-0, .la-panel-left-close.la-on .la-panel-left-close__fx-line-0 { animation: la-panel-left-close-line-0 1.25s both; }
.la-panel-left-close:hover .la-panel-left-close__fx-line-1, .la-panel-left-close.la-on .la-panel-left-close__fx-line-1 { animation: la-panel-left-close-line-1 1.25s both; }
.la-panel-left-close:hover .la-panel-left-close__fx-line-2, .la-panel-left-close.la-on .la-panel-left-close__fx-line-2 { animation: la-panel-left-close-line-2 1.25s both; }
@keyframes la-panel-left-close-knock {
  0%, 53.52% { transform: none; animation-timing-function: steps(1, end); }
  53.6% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.6%, 100% { transform: none; }
}
@keyframes la-panel-left-close-divider {
  0%, 4.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4%, 43.2% { transform: translateX(3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6%, 70.4% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-panel-left-close-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4%, 34.4% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.6%, 43.2% { transform: translateX(3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6%, 70.4% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-panel-left-close-ink {
  0% { opacity: 0; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.8% { opacity: 1; d: path('M3 3 9 3 9 12 3 12z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4%, 43.2% { opacity: 1; d: path('M3 3 12.2 3 12.2 21 3 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6% { opacity: 1; d: path('M3 3 3 3 3 21 3 21z'); }
  53.68%, 100% { opacity: 0; d: path('M3 3 9 3 9 3.2 3 3.2z'); }
}
@keyframes la-panel-left-close-line-0 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2%, 54.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.48%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-left-close-line-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8%, 54.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.48%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-left-close-line-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  24.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4%, 54.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.48%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-left-close .la-panel-left-close__knock, .la-panel-left-close .la-panel-left-close__divider, .la-panel-left-close .la-panel-left-close__chevron, .la-panel-left-close .la-panel-left-close__fx-ink, .la-panel-left-close .la-panel-left-close__fx-line-0, .la-panel-left-close .la-panel-left-close__fx-line-1, .la-panel-left-close .la-panel-left-close__fx-line-2 { animation: none !important; } }
`

export function PanelLeftCloseIcon({ size = 24, animate, className, ...props }: PanelLeftCloseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-left-close-frame-${uid}`
  const linesId = `la-panel-left-close-lines-${uid}`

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
      className={`la-panel-left-close${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
            <path className="la-panel-left-close__fx-line-0" pathLength={1} d="M5.9 7H9.8" />
            <path className="la-panel-left-close__fx-line-1" pathLength={1} d="M5.9 11H9.8" />
            <path className="la-panel-left-close__fx-line-2" pathLength={1} d="M5.9 15H8.6" />
          </g>
        </mask>
      </defs>
      <g className="la-panel-left-close__knock">
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${linesId})`}>
            <path className="la-panel-left-close__fx-ink" fill="currentColor" stroke="none" d="M3 3 9 3 9 21 3 21z" />
          </g>
          <path className="la-panel-left-close__divider" d="M9 3v18" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-left-close__chevron" d="m16 15-3-3 3-3" />
      </g>
    </svg>
  )
}

export default PanelLeftCloseIcon
