import { type SVGProps, useId } from 'react'

export interface PanelBottomCloseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut it: ink runs into the panel and its lines light up in white, wide open and in the way; the chevron draws back, throws itself at it and
// slams it shut into the floor, lines and all, so hard that the whole window jumps; then it is let out again to where it was.
// Ink and divider move on the same keys; the lines are cut out of the ink with a mask.
const css = `
.la-panel-bottom-close .la-panel-bottom-close__fx-ink, .la-panel-bottom-close .la-panel-bottom-close__fx-line-0, .la-panel-bottom-close .la-panel-bottom-close__fx-line-1 { opacity: 0; }
.la-panel-bottom-close:hover .la-panel-bottom-close__knock, .la-panel-bottom-close.la-on .la-panel-bottom-close__knock { animation: la-panel-bottom-close-knock 1.25s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__divider, .la-panel-bottom-close.la-on .la-panel-bottom-close__divider { animation: la-panel-bottom-close-divider 1.25s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__chevron, .la-panel-bottom-close.la-on .la-panel-bottom-close__chevron { animation: la-panel-bottom-close-chevron 1.25s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__fx-ink, .la-panel-bottom-close.la-on .la-panel-bottom-close__fx-ink { animation: la-panel-bottom-close-ink 1.25s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__fx-line-0, .la-panel-bottom-close.la-on .la-panel-bottom-close__fx-line-0 { animation: la-panel-bottom-close-line-0 1.25s both; }
.la-panel-bottom-close:hover .la-panel-bottom-close__fx-line-1, .la-panel-bottom-close.la-on .la-panel-bottom-close__fx-line-1 { animation: la-panel-bottom-close-line-1 1.25s both; }
@keyframes la-panel-bottom-close-knock {
  0%, 53.52% { transform: none; animation-timing-function: steps(1, end); }
  53.6% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.6%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-divider {
  0%, 4.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4%, 43.2% { transform: translateY(-3.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6%, 70.4% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-chevron {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4%, 34.4% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.6%, 43.2% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6%, 70.4% { transform: translateY(6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-panel-bottom-close-ink {
  0% { opacity: 0; d: path('M3 21 3 15 3.2 15 3.2 21z'); animation-timing-function: steps(1, end); }
  0.08% { opacity: 1; d: path('M3 21 3 15 3.2 15 3.2 21z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4.8% { opacity: 1; d: path('M3 21 3 15 12 15 12 21z'); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4%, 43.2% { opacity: 1; d: path('M3 21 3 11.8 21 11.8 21 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.6% { opacity: 1; d: path('M3 21 3 21 21 21 21 21z'); }
  53.68%, 100% { opacity: 0; d: path('M3 21 3 15 3.2 15 3.2 21z'); }
}
@keyframes la-panel-bottom-close-line-0 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.2%, 54.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.48%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-bottom-close-line-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  19.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8%, 54.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  54.48%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom-close .la-panel-bottom-close__knock, .la-panel-bottom-close .la-panel-bottom-close__divider, .la-panel-bottom-close .la-panel-bottom-close__chevron, .la-panel-bottom-close .la-panel-bottom-close__fx-ink, .la-panel-bottom-close .la-panel-bottom-close__fx-line-0, .la-panel-bottom-close .la-panel-bottom-close__fx-line-1 { animation: none !important; } }
`

export function PanelBottomCloseIcon({ size = 24, animate, className, ...props }: PanelBottomCloseIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-bottom-close-frame-${uid}`
  const linesId = `la-panel-bottom-close-lines-${uid}`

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
      className={`la-panel-bottom-close${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
            <path className="la-panel-bottom-close__fx-line-0" pathLength={1} d="M7 15h10" />
            <path className="la-panel-bottom-close__fx-line-1" pathLength={1} d="M7 18.2h6" />
          </g>
        </mask>
      </defs>
      <g className="la-panel-bottom-close__knock">
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${linesId})`}>
            <path className="la-panel-bottom-close__fx-ink" fill="currentColor" stroke="none" d="M3 21 3 15 21 15 21 21z" />
          </g>
          <path className="la-panel-bottom-close__divider" d="M3 15h18" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path className="la-panel-bottom-close__chevron" d="m15 8-3 3-3-3" />
      </g>
    </svg>
  )
}

export default PanelBottomCloseIcon
