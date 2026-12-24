import { type SVGProps, useId } from 'react'

export interface ZodiacAriesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ram: the stem of the sign fills out into a long face under the two curled horns, blinks, draws its head back
// and butts, hard enough to shake dust out on both sides.
const css = `
.la-zodiac-aries .la-zodiac-aries__head { transform-box: view-box; transform-origin: 12px 22px; }
.la-zodiac-aries .la-zodiac-aries__right { transform-box: view-box; transform-origin: 12px 7.5px; }
.la-zodiac-aries .la-zodiac-aries__fx-left { opacity: 0; transform-box: view-box; transform-origin: 12px 7.5px; }
.la-zodiac-aries .la-zodiac-aries__fx-face { opacity: 0; transform-box: view-box; transform-origin: 12px 9px; }
.la-zodiac-aries .la-zodiac-aries__eyes { transform-box: view-box; transform-origin: 12px 12.4px; }
.la-zodiac-aries .la-zodiac-aries__fx-dust { opacity: 0; transform-box: view-box; transform-origin: 12px 16px; }
.la-zodiac-aries:hover .la-zodiac-aries__real, .la-zodiac-aries.la-on .la-zodiac-aries__real { animation: la-zodiac-aries-hide-real 1.2s steps(1, end) both; }
.la-zodiac-aries:hover .la-zodiac-aries__head, .la-zodiac-aries.la-on .la-zodiac-aries__head { animation: la-zodiac-aries-head 1.2s both; }
.la-zodiac-aries:hover .la-zodiac-aries__right, .la-zodiac-aries.la-on .la-zodiac-aries__right { animation: la-zodiac-aries-right 1.2s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-left, .la-zodiac-aries.la-on .la-zodiac-aries__fx-left { animation: la-zodiac-aries-left 1.2s both, la-zodiac-aries-show-left 1.2s steps(1, end) both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-face, .la-zodiac-aries.la-on .la-zodiac-aries__fx-face { animation: la-zodiac-aries-face 1.2s both, la-zodiac-aries-show-face 1.2s steps(1, end) both; }
.la-zodiac-aries:hover .la-zodiac-aries__eyes, .la-zodiac-aries.la-on .la-zodiac-aries__eyes { animation: la-zodiac-aries-eyes 1.2s both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-dust, .la-zodiac-aries.la-on .la-zodiac-aries__fx-dust { animation: la-zodiac-aries-dust 1.2s both, la-zodiac-aries-show-dust 1.2s steps(1, end) both; }
@keyframes la-zodiac-aries-hide-real {
  0% { opacity: 1; }
  7.5% { opacity: 0; }
  90% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-aries-head {
  0% { transform: none; }
  40% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67%, 56.67% { transform: scale(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.17%, 100% { transform: none; }
}
@keyframes la-zodiac-aries-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 80% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-zodiac-aries-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 80% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: rotate(3deg); }
}
@keyframes la-zodiac-aries-show-left {
  0% { opacity: 0; }
  7.5% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-aries-face {
  0% { transform: scaleX(.25); }
  7.5% { transform: scaleX(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67%, 78.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: scaleX(.25); }
}
@keyframes la-zodiac-aries-show-face {
  0% { opacity: 0; }
  7.5% { opacity: 1; }
  90% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-aries-eyes {
  0%, 30.83% { transform: none; }
  34.17%, 37.5% { transform: scaleY(.15); }
  40.83% { transform: none; }
  78.33% { transform: none; }
  81.67%, 90.83% { transform: scaleY(0); animation-timing-function: steps(1, end); }
  90.92%, 100% { transform: none; }
}
@keyframes la-zodiac-aries-dust {
  0%, 64.58% { transform: scale(.8, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75%, 100% { transform: none; }
}
@keyframes la-zodiac-aries-show-dust {
  0% { opacity: 0; }
  64.58% { opacity: 1; }
  80% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-aries .la-zodiac-aries__real, .la-zodiac-aries .la-zodiac-aries__head, .la-zodiac-aries .la-zodiac-aries__right, .la-zodiac-aries .la-zodiac-aries__fx-left, .la-zodiac-aries .la-zodiac-aries__fx-face, .la-zodiac-aries .la-zodiac-aries__eyes, .la-zodiac-aries .la-zodiac-aries__fx-dust { animation: none !important; } }
`

export function ZodiacAriesIcon({ size = 24, animate, className, ...props }: ZodiacAriesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const eyesId = `la-zodiac-aries-eyes-${uid}`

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
      className={`la-zodiac-aries${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={eyesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-zodiac-aries__eyes" fill="black" stroke="none" d="M8.95 12.4a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0zM12.75 12.4a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0z" />
          <path fill="black" stroke="none" d="M10.3 19.2a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0zM12.5 19.2a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0 -1.2 0z" />
        </mask>
      </defs>
      <g className="la-zodiac-aries__head">
        <path className="la-zodiac-aries__right" d="M12 7.5a4.5 4.5 0 1 1 5 4.5" />
        <path className="la-zodiac-aries__real" d="M7 12a4.5 4.5 0 1 1 5-4.5V21" />
        <path className="la-zodiac-aries__fx-left" d="M7 12a4.5 4.5 0 1 1 5-4.5" />
        <g mask={`url(#${eyesId})`}>
          <path className="la-zodiac-aries__fx-face" fill="currentColor" stroke="none" d="M7.8 10.8C7.6 8.2 9.6 6.9 12 6.9s4.4 1.3 4.2 3.9c-.2 2.6-.9 4.6-1.1 7.2-.2 2.8-1.4 4-3.1 4s-2.9-1.2-3.1-4c-.2-2.6-.9-4.6-1.1-7.2z" />
        </g>
      </g>
      <path className="la-zodiac-aries__fx-dust" d="M5.6 16.2 2.4 15M5.8 19.4 2.8 21M18.4 16.2l3.2-1.2M18.2 19.4l3 1.6" />
    </svg>
  )
}

export default ZodiacAriesIcon
