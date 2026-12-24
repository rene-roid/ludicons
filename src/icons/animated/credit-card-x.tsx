import { type SVGProps, useId } from 'react'

export interface CreditCardXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Card declined: the card goes half way into the slot and stops; the X is struck across it in two bold strokes,
// and with the second one the card is sent straight back out.
const css = `
.la-credit-card-x .la-credit-card-x__fx-slot { opacity: 0; }
.la-credit-card-x .la-credit-card-x__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-credit-card-x:hover .la-credit-card-x__fx-slot, .la-credit-card-x.la-on .la-credit-card-x__fx-slot { animation: la-credit-card-x-slot 1s both; }
.la-credit-card-x:hover .la-credit-card-x__card, .la-credit-card-x.la-on .la-credit-card-x__card { animation: la-credit-card-x-card 1s both; }
.la-credit-card-x:hover .la-credit-card-x__one, .la-credit-card-x.la-on .la-credit-card-x__one { animation: la-credit-card-x-one 1s both; }
.la-credit-card-x:hover .la-credit-card-x__two, .la-credit-card-x.la-on .la-credit-card-x__two { animation: la-credit-card-x-two 1s both; }
.la-credit-card-x:hover .la-credit-card-x__sign, .la-credit-card-x.la-on .la-credit-card-x__sign { animation: la-credit-card-x-sign 1s both; }
@keyframes la-credit-card-x-slot {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  85.2%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-credit-card-x-card {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 52% { transform: translateY(5.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-credit-card-x-one {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.04; opacity: 1; animation-timing-function: steps(1, end); }
  11.1% { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.04; opacity: 0; animation-timing-function: steps(1, end); }
  37% { stroke-dasharray: 1.05 2; stroke-dashoffset: .9; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-credit-card-x-two {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.04; opacity: 1; animation-timing-function: steps(1, end); }
  11.1% { stroke-dasharray: 1.05 2; stroke-dashoffset: 1.04; opacity: 0; animation-timing-function: steps(1, end); }
  46% { stroke-dasharray: 1.05 2; stroke-dashoffset: .9; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-credit-card-x-sign {
  0%, 36% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 70% { stroke-width: 2.7px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-x .la-credit-card-x__fx-slot, .la-credit-card-x .la-credit-card-x__card, .la-credit-card-x .la-credit-card-x__one, .la-credit-card-x .la-credit-card-x__two, .la-credit-card-x .la-credit-card-x__sign { animation: none !important; } }
`

export function CreditCardXIcon({ size = 24, animate, className, ...props }: CreditCardXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-credit-card-x-gap-${uid}`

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
      className={`la-credit-card-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={gapId}>
          <path d="M0 0h24v21H0z" fill="#fff" stroke="none" />
          <path className="la-credit-card-x__one" pathLength={1} d="m16.5 14.5 5 5" stroke="#000" strokeWidth={5} />
          <path className="la-credit-card-x__two" pathLength={1} d="m21.5 14.5-5 5" stroke="#000" strokeWidth={5} />
        </mask>
      </defs>
      <g mask={`url(#${gapId})`}>
        <g className="la-credit-card-x__card">
          <path d="M12.5 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3.5" />
          <path d="M2 10h20" />
          <path d="M6 14h2" />
        </g>
      </g>
      <g className="la-credit-card-x__sign">
        <path className="la-credit-card-x__one" pathLength={1} d="m16.5 14.5 5 5" />
        <path className="la-credit-card-x__two" pathLength={1} d="m21.5 14.5-5 5" />
      </g>
      <path className="la-credit-card-x__fx-slot" d="M2 22h20" />
    </svg>
  )
}

export default CreditCardXIcon
