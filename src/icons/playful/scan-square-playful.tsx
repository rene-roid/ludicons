import { type SVGProps, useId } from 'react'

export interface ScanSquarePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is in the box? The brackets spread, the square is brought up close, and the laser runs down it like an X-ray
// at the airport: behind it the box turns black, and there in white sits a rubber duck. The brackets snap in, and it
// bobs twice, quack, quack; then the ink runs out and it is only a box again.
const css = `
.la-scan-square-playful .la-scan-square-playful__frame, .la-scan-square-playful .la-scan-square-playful__box, .la-scan-square-playful .la-scan-square-playful__duck { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-square-playful .la-scan-square-playful__fx-laser, .la-scan-square-playful .la-scan-square-playful__fx-ink, .la-scan-square-playful .la-scan-square-playful__fx-shut, .la-scan-square-playful .la-scan-square-playful__fx-open { opacity: 0; }
.la-scan-square-playful:hover .la-scan-square-playful__frame, .la-scan-square-playful.la-on .la-scan-square-playful__frame { animation: la-scan-square-playful-frame 1.6s both; }
.la-scan-square-playful:hover .la-scan-square-playful__box, .la-scan-square-playful.la-on .la-scan-square-playful__box { animation: la-scan-square-playful-box 1.6s both; }
.la-scan-square-playful:hover .la-scan-square-playful__level, .la-scan-square-playful.la-on .la-scan-square-playful__level { animation: la-scan-square-playful-level 1.6s both; }
.la-scan-square-playful:hover .la-scan-square-playful__fx-ink, .la-scan-square-playful.la-on .la-scan-square-playful__fx-ink { animation: la-scan-square-playful-show-ink 1.6s both; }
.la-scan-square-playful:hover .la-scan-square-playful__fx-laser, .la-scan-square-playful.la-on .la-scan-square-playful__fx-laser { animation: la-scan-square-playful-show-laser 1.6s both; }
.la-scan-square-playful:hover .la-scan-square-playful__duck, .la-scan-square-playful.la-on .la-scan-square-playful__duck { animation: la-scan-square-playful-duck 1.6s both; }
.la-scan-square-playful:hover .la-scan-square-playful__fx-shut, .la-scan-square-playful.la-on .la-scan-square-playful__fx-shut { animation: la-scan-square-playful-show-shut 1.6s both; }
.la-scan-square-playful:hover .la-scan-square-playful__fx-open, .la-scan-square-playful.la-on .la-scan-square-playful__fx-open { animation: la-scan-square-playful-show-open 1.6s both; }
@keyframes la-scan-square-playful-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 40% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.13% { transform: scale(.98); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.25%, 100% { transform: none; }
}
@keyframes la-scan-square-playful-box {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5%, 80.63% { transform: scale(1.45); stroke-width: 1.38px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-scan-square-playful-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  15.56% { transform: translate(0px, -16px); animation-timing-function: linear; }
  38.75%, 77.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.38% { transform: translate(0px, 16px); animation-timing-function: steps(1, end); }
  90.63%, 100% { transform: none; }
}
@keyframes la-scan-square-playful-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15.63% { opacity: 1; animation-timing-function: steps(1, end); }
  89.38%, 100% { opacity: 0; }
}
@keyframes la-scan-square-playful-show-laser {
  0% { opacity: 0; transform: translate(0px, -8px); animation-timing-function: steps(1, end); }
  15.63% { opacity: 1; transform: translate(0px, -8px); animation-timing-function: linear; }
  38.75% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: steps(1, end); }
  38.81%, 100% { opacity: 0; transform: translate(0px, 8px); }
}
@keyframes la-scan-square-playful-duck {
  0%, 48.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.13% { transform: translate(0px, -1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.38%, 61.25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.63% { transform: translate(0px, -1.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.88%, 100% { transform: none; }
}
@keyframes la-scan-square-playful-show-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.06% { opacity: 1; animation-timing-function: steps(1, end); }
  48.75% { opacity: 0; animation-timing-function: steps(1, end); }
  58.13% { opacity: 1; animation-timing-function: steps(1, end); }
  61.25% { opacity: 0; animation-timing-function: steps(1, end); }
  70.63% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-scan-square-playful-show-open {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  48.75% { opacity: 1; animation-timing-function: steps(1, end); }
  58.13% { opacity: 0; animation-timing-function: steps(1, end); }
  61.25% { opacity: 1; animation-timing-function: steps(1, end); }
  70.63%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-square-playful .la-scan-square-playful__frame, .la-scan-square-playful .la-scan-square-playful__box, .la-scan-square-playful .la-scan-square-playful__level, .la-scan-square-playful .la-scan-square-playful__fx-ink, .la-scan-square-playful .la-scan-square-playful__fx-laser, .la-scan-square-playful .la-scan-square-playful__duck, .la-scan-square-playful .la-scan-square-playful__fx-shut, .la-scan-square-playful .la-scan-square-playful__fx-open { animation: none !important; } }
`

export function ScanSquarePlayfulIcon({ size = 24, animate, className, ...props }: ScanSquarePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-scan-square-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-scan-square-playful-level-${uid}`}>
          <path className="la-scan-square-playful__level" d="M0 4h24v16H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-scan-square-playful-slit-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-square-playful__fx-laser" stroke="#000" strokeWidth={3.8} d="M2 12h20" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-scan-square-playful-duck-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-scan-square-playful__duck" fill="#000" stroke="none">
            <circle cx="13.1" cy="9.9" r="2.2" />
            <path d="M7.3 11.4c.9 1 2.2 1.1 3.3.7.8-.3 1.3-.8 1.8-1.2h2.7c1.3 2.2.4 5.1-2.4 5.1h-2.3c-2.6 0-3.8-2.2-3.1-4.6z" />
            <circle cx="13.6" cy="9.5" r=".65" fill="#fff" />
            <path className="la-scan-square-playful__fx-shut" d="m14.9 9.1 2.1.9-2.1 1z" />
            <path className="la-scan-square-playful__fx-open" d="m14.7 8.9 2.3-.4-1.6 1.5 1.6 1.7-2.4-.5z" />
          </g>
        </mask>
      </defs>
      <g className="la-scan-square-playful__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g mask={`url(#la-scan-square-playful-slit-${uid})`}>
        <g className="la-scan-square-playful__box">
          <rect width="8" height="8" x="8" y="8" rx="1" />
        </g>
        <g clipPath={`url(#la-scan-square-playful-level-${uid})`}>
          <g mask={`url(#la-scan-square-playful-duck-${uid})`}>
            <g className="la-scan-square-playful__box">
              <rect className="la-scan-square-playful__fx-ink" x="8" y="8" width="8" height="8" rx="1" fill="currentColor" stroke="none" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-scan-square-playful__fx-laser" strokeWidth={1.4} d="M4.8 12h14.4" />
    </svg>
  )
}

export default ScanSquarePlayfulIcon
