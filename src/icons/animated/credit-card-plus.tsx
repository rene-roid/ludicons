import { type SVGProps, useId } from 'react'

export interface CreditCardPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Card added: a slot opens under the card and a new one comes up out of it, solid, its stripe and chip left
// white, and stops exactly in place; the plus goes bold, and the ink is drawn into it.
const css = `
.la-credit-card-plus .la-credit-card-plus__fx-new, .la-credit-card-plus .la-credit-card-plus__fx-slot { opacity: 0; }
.la-credit-card-plus .la-credit-card-plus__fx-slot { transform-box: fill-box; transform-origin: center; }
.la-credit-card-plus .la-credit-card-plus__lit { transform-box: view-box; transform-origin: 19px 17px; }
.la-credit-card-plus:hover .la-credit-card-plus__fx-slot, .la-credit-card-plus.la-on .la-credit-card-plus__fx-slot { animation: la-credit-card-plus-slot 1.05s both; }
.la-credit-card-plus:hover .la-credit-card-plus__fx-new, .la-credit-card-plus.la-on .la-credit-card-plus__fx-new { animation: la-credit-card-plus-show 1.05s both; }
.la-credit-card-plus:hover .la-credit-card-plus__new, .la-credit-card-plus.la-on .la-credit-card-plus__new { animation: la-credit-card-plus-new 1.05s both; }
.la-credit-card-plus:hover .la-credit-card-plus__lit, .la-credit-card-plus.la-on .la-credit-card-plus__lit { animation: la-credit-card-plus-lit 1.05s both; }
.la-credit-card-plus:hover .la-credit-card-plus__sign, .la-credit-card-plus.la-on .la-credit-card-plus__sign { animation: la-credit-card-plus-sign 1.05s both; }
@keyframes la-credit-card-plus-slot {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  0.95% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.52%, 36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.52% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  49.71%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-credit-card-plus-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.62% { opacity: 1; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; }
}
@keyframes la-credit-card-plus-new {
  0%, 7.62% { transform: translateY(17px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38.1%, 100% { transform: none; }
}
@keyframes la-credit-card-plus-lit {
  0%, 66.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { transform: scale(.05); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-credit-card-plus-sign {
  0%, 34.29% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.86%, 66.67% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.62%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-plus .la-credit-card-plus__fx-slot, .la-credit-card-plus .la-credit-card-plus__fx-new, .la-credit-card-plus .la-credit-card-plus__new, .la-credit-card-plus .la-credit-card-plus__lit, .la-credit-card-plus .la-credit-card-plus__sign { animation: none !important; } }
`

export function CreditCardPlusIcon({ size = 24, animate, className, ...props }: CreditCardPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const aboveId = `la-credit-card-plus-above-${uid}`
  const litId = `la-credit-card-plus-lit-${uid}`
  const faceId = `la-credit-card-plus-face-${uid}`
  const gapId = `la-credit-card-plus-gap-${uid}`
  const oldId = `la-credit-card-plus-old-${uid}`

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
      className={`la-credit-card-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={aboveId}>
          <path d="M0 0h24v21H0z" />
        </clipPath>
        <clipPath id={litId}>
          <circle className="la-credit-card-plus__lit" cx="19" cy="17" r="23" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={faceId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="M2 10h20M6 14h2" stroke="#000" strokeLinecap="butt" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={gapId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="M16 17h6M19 14v6" stroke="#000" strokeWidth={6} />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={oldId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <g className="la-credit-card-plus__fx-new" clipPath={`url(#${litId})`}>
            <rect className="la-credit-card-plus__new" x="2" y="5" width="20" height="14" rx="2" fill="#000" stroke="#000" />
          </g>
        </mask>
      </defs>
      <path d="M22 11.354V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8.536" />
      <g mask={`url(#${oldId})`}>
        <path d="M22 10H2" />
        <path d="M6 14h2" />
      </g>
      <g className="la-credit-card-plus__fx-new" clipPath={`url(#${aboveId})`}>
        <g clipPath={`url(#${litId})`}>
          <g mask={`url(#${gapId})`}>
            <g className="la-credit-card-plus__new">
              <rect className="la-credit-card-plus__fx-new-in" x="2" y="5" width="20" height="14" rx="2" fill="currentColor" mask={`url(#${faceId})`} />
            </g>
          </g>
        </g>
      </g>
      <g className="la-credit-card-plus__sign">
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </g>
      <path className="la-credit-card-plus__fx-slot" d="M2 22h20" />
    </svg>
  )
}

export default CreditCardPlusIcon
