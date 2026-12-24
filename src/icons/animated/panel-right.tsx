import { type SVGProps, useId } from 'react'

export interface PanelRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Turn it up: ink runs down the panel and there is a slider in it, shining white; the knob is pushed up, down and all the way up to the top, and the
// ball on the page grows, shrinks and swells along with it, until the page is full; then it is let go and the ink runs back up.
// Knob and ball move on the same keys; the slider is cut out of the solid panel with a mask.
const css = `
.la-panel-right .la-panel-right__fx-side, .la-panel-right .la-panel-right__fx-knob { opacity: 0; }
.la-panel-right .la-panel-right__fx-ball { transform: scale(0); transform-box: view-box; transform-origin: 9px 12px; }
.la-panel-right:hover .la-panel-right__fx-side, .la-panel-right.la-on .la-panel-right__fx-side { animation: la-panel-right-side 1.35s both; }
.la-panel-right:hover .la-panel-right__fx-knob, .la-panel-right.la-on .la-panel-right__fx-knob { animation: la-panel-right-knob 1.35s both; }
.la-panel-right:hover .la-panel-right__fx-ball, .la-panel-right.la-on .la-panel-right__fx-ball { animation: la-panel-right-ball 1.35s both; }
@keyframes la-panel-right-side {
  0% { opacity: 0; d: path('M21 3 15 3 15 3.2 21 3.2z'); animation-timing-function: steps(1, end); }
  2.22% { opacity: 1; d: path('M21 3 15 3 15 3.2 21 3.2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.07%, 83.7% { opacity: 1; d: path('M21 3 15 3 15 21 21 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.07% { opacity: 1; d: path('M21 3 15 3 15 3.2 21 3.2z'); animation-timing-function: steps(1, end); }
  94.15%, 100% { opacity: 0; d: path('M21 3 15 3 15 3.2 21 3.2z'); }
}
@keyframes la-panel-right-knob {
  0% { opacity: 0; transform: translateY(-0.9px); animation-timing-function: steps(1, end); }
  11.11% { opacity: 1; transform: translateY(-0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.63% { opacity: 1; transform: translateY(-7.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.44% { opacity: 1; transform: translateY(-2.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.22%, 72.59% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.7% { opacity: 1; transform: translateY(-0.9px); animation-timing-function: steps(1, end); }
  94.15%, 100% { opacity: 0; transform: translateY(-0.9px); }
}
@keyframes la-panel-right-ball {
  0%, 8.15% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.11% { transform: scale(.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.63% { transform: scale(.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.44% { transform: scale(.36); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.22%, 72.59% { transform: scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.7% { transform: scale(.14); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.89%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-panel-right .la-panel-right__fx-side, .la-panel-right .la-panel-right__fx-knob, .la-panel-right .la-panel-right__fx-ball { animation: none !important; } }
`

export function PanelRightIcon({ size = 24, animate, className, ...props }: PanelRightIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-right-frame-${uid}`
  const sliderId = `la-panel-right-slider-${uid}`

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
      className={`la-panel-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={sliderId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={1.2} d="M18 6.5v11" />
          <path className="la-panel-right__fx-knob" d="M17 16.5h2" stroke="black" strokeWidth={2.6} />
        </mask>
      </defs>
      <g clipPath={`url(#${frameId})`}>
        <g mask={`url(#${sliderId})`}>
          <path className="la-panel-right__fx-side" fill="currentColor" stroke="none" d="M21 3 15 3 15 21 21 21z" />
        </g>
      </g>
      <circle className="la-panel-right__fx-ball" cx="9" cy="12" r="4.3" fill="currentColor" stroke="none" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M15 3v18" />
    </svg>
  )
}

export default PanelRightIcon
