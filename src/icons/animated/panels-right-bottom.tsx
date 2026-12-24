import { type SVGProps, useId } from 'react'

export interface PanelsRightBottomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Studio: ink runs round both panels, a volume slider down the side and a big white play button along the bottom; play is pressed and turns into
// pause, and up in the window the levels start to jump, higher and higher as the volume is pushed up; then it stops and the ink runs back.
// Slider and button are cut out of the solid panels with a mask.
const css = `
.la-panels-right-bottom .la-panels-right-bottom__fx-side, .la-panels-right-bottom .la-panels-right-bottom__fx-floor, .la-panels-right-bottom .la-panels-right-bottom__fx-knob, .la-panels-right-bottom .la-panels-right-bottom__fx-pause { opacity: 0; }
.la-panels-right-bottom .la-panels-right-bottom__play { transform-box: view-box; transform-origin: 9px 18px; }
.la-panels-right-bottom .la-panels-right-bottom__fx-l0, .la-panels-right-bottom .la-panels-right-bottom__fx-l1, .la-panels-right-bottom .la-panels-right-bottom__fx-l2 { opacity: 0; transform-box: view-box; transform-origin: 0 13.2px; }
.la-panels-right-bottom:hover .la-panels-right-bottom__fx-side, .la-panels-right-bottom.la-on .la-panels-right-bottom__fx-side { animation: la-panels-right-bottom-side 1.4s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__fx-floor, .la-panels-right-bottom.la-on .la-panels-right-bottom__fx-floor { animation: la-panels-right-bottom-floor 1.4s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__fx-knob, .la-panels-right-bottom.la-on .la-panels-right-bottom__fx-knob { animation: la-panels-right-bottom-knob 1.4s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__play, .la-panels-right-bottom.la-on .la-panels-right-bottom__play { animation: la-panels-right-bottom-play 1.4s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__fx-pause, .la-panels-right-bottom.la-on .la-panels-right-bottom__fx-pause { animation: la-panels-right-bottom-pause 1.4s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__fx-l0, .la-panels-right-bottom.la-on .la-panels-right-bottom__fx-l0 { animation: la-panels-right-bottom-l0 1.4s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__fx-l1, .la-panels-right-bottom.la-on .la-panels-right-bottom__fx-l1 { animation: la-panels-right-bottom-l1 1.4s both; }
.la-panels-right-bottom:hover .la-panels-right-bottom__fx-l2, .la-panels-right-bottom.la-on .la-panels-right-bottom__fx-l2 { animation: la-panels-right-bottom-l2 1.4s both; }
@keyframes la-panels-right-bottom-side {
  0% { opacity: 0; d: path('M21 3 15 3 15 3.2 21 3.2z'); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; d: path('M21 3 15 3 15 3.2 21 3.2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.71%, 87.86% { opacity: 1; d: path('M21 3 15 3 15 21 21 21z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; d: path('M21 3 15 3 15 3.2 21 3.2z'); animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; d: path('M21 3 15 3 15 3.2 21 3.2z'); }
}
@keyframes la-panels-right-bottom-floor {
  0% { opacity: 0; d: path('M14.8 15h.2v6h-.2z'); animation-timing-function: steps(1, end); }
  7.14% { opacity: 1; d: path('M14.8 15h.2v6h-.2z'); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 82.86% { opacity: 1; d: path('M3 15h12v6H3z'); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.57% { opacity: 1; d: path('M14.8 15h.2v6h-.2z'); animation-timing-function: steps(1, end); }
  88.64%, 100% { opacity: 0; d: path('M14.8 15h.2v6h-.2z'); }
}
@keyframes la-panels-right-bottom-knob {
  0% { opacity: 0; transform: translateY(-0.9px); animation-timing-function: steps(1, end); }
  7.14%, 28.57% { opacity: 1; transform: translateY(-0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.14%, 72.14% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82.14% { opacity: 1; transform: translateY(-0.9px); animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; transform: translateY(-0.9px); }
}
@keyframes la-panels-right-bottom-play {
  0%, 15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.29% { opacity: 1; transform: scale(.6); animation-timing-function: steps(1, end); }
  19.36% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  95.14%, 100% { opacity: 1; transform: none; }
}
@keyframes la-panels-right-bottom-pause {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.36% { opacity: 1; animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; }
}
@keyframes la-panels-right-bottom-l0 {
  0% { opacity: 0; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  21.43% { opacity: 1; transform: scaleY(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.86% { opacity: 1; transform: scaleY(0.22); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.79% { opacity: 1; transform: scaleY(0.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71% { opacity: 1; transform: scaleY(0.39); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.64% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.57% { opacity: 1; transform: scaleY(0.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5%, 80.71% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.43% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  86.5%, 100% { opacity: 0; transform: scaleY(.05); }
}
@keyframes la-panels-right-bottom-l1 {
  0% { opacity: 0; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  21.43% { opacity: 1; transform: scaleY(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.86% { opacity: 1; transform: scaleY(0.43); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.79% { opacity: 1; transform: scaleY(0.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71% { opacity: 1; transform: scaleY(0.83); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.64% { opacity: 1; transform: scaleY(0.55); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.57% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5%, 80.71% { opacity: 1; transform: scaleY(0.75); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.43% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  86.5%, 100% { opacity: 0; transform: scaleY(.05); }
}
@keyframes la-panels-right-bottom-l2 {
  0% { opacity: 0; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  21.43% { opacity: 1; transform: scaleY(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.86% { opacity: 1; transform: scaleY(0.28); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.79% { opacity: 1; transform: scaleY(0.56); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71% { opacity: 1; transform: scaleY(0.31); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.64% { opacity: 1; transform: scaleY(0.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.57% { opacity: 1; transform: scaleY(0.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.5%, 80.71% { opacity: 1; transform: scaleY(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.43% { opacity: 1; transform: scaleY(.05); animation-timing-function: steps(1, end); }
  86.5%, 100% { opacity: 0; transform: scaleY(.05); }
}
@media (prefers-reduced-motion: reduce) { .la-panels-right-bottom .la-panels-right-bottom__fx-side, .la-panels-right-bottom .la-panels-right-bottom__fx-floor, .la-panels-right-bottom .la-panels-right-bottom__fx-knob, .la-panels-right-bottom .la-panels-right-bottom__play, .la-panels-right-bottom .la-panels-right-bottom__fx-pause, .la-panels-right-bottom .la-panels-right-bottom__fx-l0, .la-panels-right-bottom .la-panels-right-bottom__fx-l1, .la-panels-right-bottom .la-panels-right-bottom__fx-l2 { animation: none !important; } }
`

export function PanelsRightBottomIcon({ size = 24, animate, className, ...props }: PanelsRightBottomIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panels-right-bottom-frame-${uid}`
  const studioId = `la-panels-right-bottom-studio-${uid}`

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
      className={`la-panels-right-bottom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={studioId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g fill="black" stroke="none">
            <path className="la-panels-right-bottom__play" d="M7.5 15.6 11.5 18l-4 2.4z" />
            <path className="la-panels-right-bottom__fx-pause" d="M7.2 15.8h1.3v4.4H7.2zM9.7 15.8H11v4.4H9.7z" />
          </g>
          <path stroke="black" strokeWidth={1.2} d="M18 6.5v11" />
          <path className="la-panels-right-bottom__fx-knob" d="M17 16.5h2" stroke="black" strokeWidth={2.6} />
        </mask>
      </defs>
      <g clipPath={`url(#${frameId})`}>
        <g mask={`url(#${studioId})`}>
          <path className="la-panels-right-bottom__fx-side" fill="currentColor" stroke="none" d="M21 3 15 3 15 21 21 21z" />
          <path className="la-panels-right-bottom__fx-floor" fill="currentColor" stroke="none" d="M3 15h12v6H3z" />
        </g>
      </g>
      <g fill="currentColor" stroke="none">
        <path className="la-panels-right-bottom__fx-l0" d="M5 4.8h2v8.4H5z" />
        <path className="la-panels-right-bottom__fx-l1" d="M8 4.8h2v8.4H8z" />
        <path className="la-panels-right-bottom__fx-l2" d="M11 4.8h2v8.4h-2z" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 15h12" />
      <path d="M15 3v18" />
    </svg>
  )
}

export default PanelsRightBottomIcon
