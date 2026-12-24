import { type SVGProps, useId } from 'react'

export interface CreditCardCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tap to pay: the card lifts and is tapped on the reader, the tick flicks out, and the card turns solid from the tick
// outwards: approved.
const css = `
.la-credit-card-check__spread { transform: scale(0); transform-box: view-box; transform-origin: 18px 18px; }
.la-credit-card-check__fx-solid { opacity: 0; }
.la-credit-card-check:hover .la-credit-card-check__fx-solid, .la-credit-card-check.la-on .la-credit-card-check__fx-solid { opacity: 1; }
.la-credit-card-check__fx-pad { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-credit-card-check:hover .la-credit-card-check__card, .la-credit-card-check.la-on .la-credit-card-check__card { animation: la-credit-card-check-card 1.15s both; }
.la-credit-card-check:hover .la-credit-card-check__fx-pad, .la-credit-card-check.la-on .la-credit-card-check__fx-pad { animation: la-credit-card-check-pad 1.15s both; }
.la-credit-card-check:hover .la-credit-card-check__check, .la-credit-card-check.la-on .la-credit-card-check__check { animation: la-credit-card-check-check 1.15s both; }
.la-credit-card-check:hover .la-credit-card-check__spread, .la-credit-card-check.la-on .la-credit-card-check__spread { animation: la-credit-card-check-spread 1.15s both; }
@keyframes la-credit-card-check-card {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { transform: translateY(-4px); }
  20% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29% { transform: translateY(1px); }
  38% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: none; }
  100% { transform: none; }
}
@keyframes la-credit-card-check-pad {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  29% { opacity: 1; transform: translateY(1px); }
  38% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  56.1% { opacity: 0; transform: scaleX(.05); }
  100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-credit-card-check-check {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16%, 31% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .42; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-credit-card-check-spread {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  36% { transform: scale(0.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { transform: scale(1); }
  76% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: scale(0.1); animation-timing-function: steps(1, end); }
  94.1% { transform: scale(0); }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-check .la-credit-card-check__card, .la-credit-card-check .la-credit-card-check__fx-pad, .la-credit-card-check .la-credit-card-check__check, .la-credit-card-check .la-credit-card-check__spread { animation: none !important; } }
`

export function CreditCardCheckIcon({ size = 24, animate, className, ...props }: CreditCardCheckIconProps) {
  const id = `la-credit-card-check-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-credit-card-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M2 10h20M6 14h2" stroke="#000" />
          <path d="m16 17 2 2 4-4" stroke="#000" strokeWidth={6} />
        </mask>
        <clipPath id={`${id}-lit`}><circle className="la-credit-card-check__spread" cx="18" cy="18" r="22" /></clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-credit-card-check__spread" cx="18" cy="18" r="22" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-credit-card-check__card">
        <path d="M12.5 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4" />
        <g mask={`url(#${id}-ink)`}>
          <path d="M2 10h20" />
          <path d="M6 14h2" />
        </g>
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-lit)`}>
            <rect className="la-credit-card-check__fx-solid" x="2" y="5" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path className="la-credit-card-check__check" pathLength={1} d="m16 17 2 2 4-4" />
      </g>
      <path className="la-credit-card-check__fx-pad" d="M5 22h14" />
    </svg>
  )
}

export default CreditCardCheckIcon
