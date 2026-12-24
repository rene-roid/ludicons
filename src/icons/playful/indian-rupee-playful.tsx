import { useId, type SVGProps } from 'react'

export interface IndianRupeePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paid by phone: a phone closes around the rupee sign, a tap sends the money off through the top of its screen, and the
// whole phone lights up solid with a big tick and rings out twice to say it arrived. Then it clears from the middle outwards
// and the sign grows back into its place.
const css = `
.la-indian-rupee-playful .la-indian-rupee-playful__hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-indian-rupee-playful .la-indian-rupee-playful__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-indian-rupee-playful .la-indian-rupee-playful__fx-phone, .la-indian-rupee-playful .la-indian-rupee-playful__fx-paid, .la-indian-rupee-playful .la-indian-rupee-playful__fx-ding { opacity: 0; }
.la-indian-rupee-playful .la-indian-rupee-playful__fx-phone-in { transform-box: view-box; transform-origin: 12px 12px; }
.la-indian-rupee-playful .la-indian-rupee-playful__fx-paid-tick { transform-box: view-box; transform-origin: 12px 11.5px; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__sign, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__sign { animation: la-indian-rupee-playful-sign 1.2s both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__shown, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__shown { animation: la-indian-rupee-playful-shown 1.2s steps(1, end) both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__fx-phone, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__fx-phone { animation: la-indian-rupee-playful-fx-phone 1.2s steps(1, end) both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__fx-phone-in, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__fx-phone-in { animation: la-indian-rupee-playful-fx-phone-in 1.2s both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__fx-paid, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__fx-paid { animation: la-indian-rupee-playful-fx-paid 1.2s steps(1, end) both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__fx-paid-tick, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__fx-paid-tick { animation: la-indian-rupee-playful-fx-paid-tick 1.2s both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__fx-ding, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__fx-ding { animation: la-indian-rupee-playful-fx-ding 1.2s steps(1, end) both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__fx-ding-l, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__fx-ding-l { animation: la-indian-rupee-playful-fx-ding-l 1.2s both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__fx-ding-r, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__fx-ding-r { animation: la-indian-rupee-playful-fx-ding-r 1.2s both; }
.la-indian-rupee-playful:hover .la-indian-rupee-playful__hole, .la-indian-rupee-playful.la-on .la-indian-rupee-playful__hole { animation: la-indian-rupee-playful-clear 1.2s both; }
@keyframes la-indian-rupee-playful-sign {
  0% { transform: translateY(0) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translateY(-1px) scale(.54); stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  27.5% { transform: translateY(0) scale(.54); stroke-width: 3.3px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: translateY(-11px) scale(.54); stroke-width: 3.3px; animation-timing-function: steps(1, end); }
  41.67% { transform: translateY(0) scale(0); stroke-width: 2px; animation-timing-function: steps(1, end); }
  75% { transform: translateY(0) scale(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { transform: translateY(0) scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-indian-rupee-playful-shown {
  0% { opacity: 1; }
  41.67% { opacity: 0; }
  75%, 100% { opacity: 1; }
}
@keyframes la-indian-rupee-playful-fx-phone {
  0% { opacity: 0; }
  10% { opacity: 1; }
  89.25%, 100% { opacity: 0; }
}
@keyframes la-indian-rupee-playful-fx-phone-in {
  0% { transform: scale(.8); animation-timing-function: steps(1, end); }
  10% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-indian-rupee-playful-fx-paid {
  0% { opacity: 0; }
  41.67% { opacity: 1; }
  89.25%, 100% { opacity: 0; }
}
@keyframes la-indian-rupee-playful-fx-paid-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: steps(1, end); }
  41.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-indian-rupee-playful-fx-ding {
  0% { opacity: 0; }
  45% { opacity: 1; }
  71.75%, 100% { opacity: 0; }
}
@keyframes la-indian-rupee-playful-fx-ding-l {
  0%, 45% { transform: translateX(1.6px); stroke-width: 0px; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  50.83% { transform: translateX(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { transform: translateX(0); stroke-width: 0px; animation-timing-function: steps(1, end); }
  57.58% { transform: translateX(1.6px); stroke-width: 0px; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  63.75% { transform: translateX(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 100% { transform: translateX(0); stroke-width: 0px; }
}
@keyframes la-indian-rupee-playful-fx-ding-r {
  0%, 45% { transform: translateX(-1.6px); stroke-width: 0px; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  50.83% { transform: translateX(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.5% { transform: translateX(0); stroke-width: 0px; animation-timing-function: steps(1, end); }
  57.58% { transform: translateX(-1.6px); stroke-width: 0px; animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  63.75% { transform: translateX(0); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 100% { transform: translateX(0); stroke-width: 0px; }
}
@keyframes la-indian-rupee-playful-clear {
  0%, 70.83% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  89.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-indian-rupee-playful .la-indian-rupee-playful__hole, .la-indian-rupee-playful .la-indian-rupee-playful__sign, .la-indian-rupee-playful .la-indian-rupee-playful__shown, .la-indian-rupee-playful .la-indian-rupee-playful__fx-phone, .la-indian-rupee-playful .la-indian-rupee-playful__fx-phone-in, .la-indian-rupee-playful .la-indian-rupee-playful__fx-paid, .la-indian-rupee-playful .la-indian-rupee-playful__fx-paid-tick, .la-indian-rupee-playful .la-indian-rupee-playful__fx-ding, .la-indian-rupee-playful .la-indian-rupee-playful__fx-ding-l, .la-indian-rupee-playful .la-indian-rupee-playful__fx-ding-r { animation: none !important; } }
`

export function IndianRupeePlayfulIcon({ size = 24, animate, className, ...props }: IndianRupeePlayfulIconProps) {
  const id = `la-indian-rupee-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-indian-rupee-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-screen`}><path d="M-6 3h36v30H-6z" /></clipPath>
        <mask id={`${id}-tick`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-indian-rupee-playful__fx-paid-tick" pathLength={1} stroke="#000" strokeWidth={2.2} d="m8.7 11.8 2.4 2.6 4.4-5.6" />
        </mask>
        <mask id={`${id}-hole`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-indian-rupee-playful__hole" cx="12" cy="12" r="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-indian-rupee-playful__shown" clipPath={`url(#${id}-screen)`}>
        <g className="la-indian-rupee-playful__sign">
          <path d="m14 20-8-8h4c5.333 0 5.333-8 0-8" />
          <path d="M6 4h12" />
          <path d="M6 8h12" />
        </g>
      </g>
      <g mask={`url(#${id}-hole)`}>
      <g className="la-indian-rupee-playful__fx-phone">
        <g className="la-indian-rupee-playful__fx-phone-in">
          <rect className="la-indian-rupee-playful__fx-phone-in-art" x="6" y="2" width="12" height="20" rx="2.6" />
          <path className="la-indian-rupee-playful__fx-phone-in-art" d="M11.2 18.6h1.6" strokeWidth={1.6} />
        </g>
      </g>
      <rect className="la-indian-rupee-playful__fx-paid" mask={`url(#${id}-tick)`} x="6" y="2" width="12" height="20" rx="2.6" fill="currentColor" />
      </g>
      <g className="la-indian-rupee-playful__fx-ding">
        <path className="la-indian-rupee-playful__fx-ding-l" d="M2.6 8.2a9 9 0 0 0 0 7.6" />
        <path className="la-indian-rupee-playful__fx-ding-r" d="M21.4 8.2a9 9 0 0 1 0 7.6" />
      </g>
    </svg>
  )
}

export default IndianRupeePlayfulIcon
