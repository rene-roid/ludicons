import { type SVGProps, useId } from 'react'

export interface PanelsLeftBottomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Animation studio: ink runs round both panels at once, tools down the side and a timeline along the bottom; the white playhead runs from one end of
// it to the other, and up on the stage a ball bounces along with it, one, two, three; then the ink runs back.
// Tools and timeline are cut out of the solid panels with a mask.
const css = `
.la-panels-left-bottom .la-panels-left-bottom__fx-side, .la-panels-left-bottom .la-panels-left-bottom__fx-floor, .la-panels-left-bottom .la-panels-left-bottom__fx-head { opacity: 0; }
.la-panels-left-bottom .la-panels-left-bottom__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-panels-left-bottom:hover .la-panels-left-bottom__fx-side, .la-panels-left-bottom.la-on .la-panels-left-bottom__fx-side { animation: la-panels-left-bottom-side 1.4s both; }
.la-panels-left-bottom:hover .la-panels-left-bottom__fx-floor, .la-panels-left-bottom.la-on .la-panels-left-bottom__fx-floor { animation: la-panels-left-bottom-floor 1.4s both; }
.la-panels-left-bottom:hover .la-panels-left-bottom__fx-head, .la-panels-left-bottom.la-on .la-panels-left-bottom__fx-head { animation: la-panels-left-bottom-head 1.4s both; }
.la-panels-left-bottom:hover .la-panels-left-bottom__fx-ball, .la-panels-left-bottom.la-on .la-panels-left-bottom__fx-ball { animation: la-panels-left-bottom-ball 1.4s both; }
@keyframes la-panels-left-bottom-side {
  0% { opacity: 0; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.71%, 87.86% { opacity: 1; d: path('M3 3 9 3 9 21 3 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; d: path('M3 3 9 3 9 3.2 3 3.2z'); animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; d: path('M3 3 9 3 9 3.2 3 3.2z'); }
}
@keyframes la-panels-left-bottom-floor {
  0% { opacity: 0; d: path('M9 15h.2v6H9z'); animation-timing-function: steps(1, end); }
  7.14% { opacity: 1; d: path('M9 15h.2v6H9z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 82.86% { opacity: 1; d: path('M9 15h12v6H9z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.57% { opacity: 1; d: path('M9 15h.2v6H9z'); animation-timing-function: steps(1, end); }
  88.64%, 100% { opacity: 0; d: path('M9 15h.2v6H9z'); }
}
@keyframes la-panels-left-bottom-head {
  0%, 15% { opacity: 1; transform: none; animation-timing-function: linear; }
  70%, 100% { opacity: 1; transform: translateX(7px); }
}
@keyframes la-panels-left-bottom-ball {
  0% { opacity: 0; transform: translate(11.8px, 6.4px); animation-timing-function: steps(1, end); }
  13.57% { opacity: 1; transform: translate(11.8px, 6.4px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  23.57% { opacity: 1; transform: translate(12.4px, 12px); animation-timing-function: cubic-bezier(0, .5, .5, 1); }
  31.43% { opacity: 1; transform: translate(13.4px, 6.2px); animation-timing-function: cubic-bezier(.5, 0, 1, .5); }
  40% { opacity: 1; transform: translate(14.4px, 12px); animation-timing-function: cubic-bezier(0, .5, .5, 1); }
  47.86% { opacity: 1; transform: translate(15.3px, 7.4px); animation-timing-function: cubic-bezier(.5, 0, 1, .5); }
  55.71% { opacity: 1; transform: translate(16.2px, 12px); animation-timing-function: cubic-bezier(0, .5, .5, 1); }
  62.86% { opacity: 1; transform: translate(17.1px, 8.8px); animation-timing-function: cubic-bezier(.5, 0, 1, .5); }
  70%, 85% { opacity: 1; transform: translate(18px, 12px); animation-timing-function: steps(1, end); }
  85.07%, 100% { opacity: 0; transform: translate(18px, 12px); }
}
@media (prefers-reduced-motion: reduce) { .la-panels-left-bottom .la-panels-left-bottom__fx-side, .la-panels-left-bottom .la-panels-left-bottom__fx-floor, .la-panels-left-bottom .la-panels-left-bottom__fx-head, .la-panels-left-bottom .la-panels-left-bottom__fx-ball { animation: none !important; } }
`

export function PanelsLeftBottomIcon({ size = 24, animate, className, ...props }: PanelsLeftBottomIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panels-left-bottom-frame-${uid}`
  const studioId = `la-panels-left-bottom-studio-${uid}`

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
      className={`la-panels-left-bottom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={studioId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path fill="black" stroke="none" d="M5.9 5.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zM5.9 11.2a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM5.9 16.2a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
          <path stroke="black" strokeWidth={1.2} d="M11 18h8" />
          <path className="la-panels-left-bottom__fx-head" d="M11.5 17v2" stroke="black" strokeWidth={2.4} />
        </mask>
      </defs>
      <g clipPath={`url(#${frameId})`}>
        <g mask={`url(#${studioId})`}>
          <path className="la-panels-left-bottom__fx-side" fill="currentColor" stroke="none" d="M3 3 9 3 9 21 3 21z" />
          <path className="la-panels-left-bottom__fx-floor" fill="currentColor" stroke="none" d="M9 15h12v6H9z" />
        </g>
      </g>
      <circle className="la-panels-left-bottom__fx-ball" r="1.8" fill="currentColor" stroke="none" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
      <path d="M9 15h12" />
    </svg>
  )
}

export default PanelsLeftBottomIcon
