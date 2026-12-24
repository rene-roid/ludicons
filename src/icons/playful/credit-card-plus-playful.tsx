import { type SVGProps, useId } from 'react'

export interface CreditCardPlusPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Topped up: a coin drops into the card, then another; with each one the plus is pressed in, the card gives under the
// weight and fills up solid by half, and then the credit is spent.
const css = `
.la-credit-card-plus-playful { overflow: visible; }
.la-credit-card-plus-playful__fx-coin-1, .la-credit-card-plus-playful__fx-coin-2 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-credit-card-plus-playful__fx-credit { opacity: 0; }
.la-credit-card-plus-playful:hover .la-credit-card-plus-playful__card, .la-credit-card-plus-playful.la-on .la-credit-card-plus-playful__card { animation: la-credit-card-plus-playful-card 1.2s both; }
.la-credit-card-plus-playful:hover .la-credit-card-plus-playful__plus, .la-credit-card-plus-playful.la-on .la-credit-card-plus-playful__plus { animation: la-credit-card-plus-playful-plus 1.2s both; }
.la-credit-card-plus-playful:hover .la-credit-card-plus-playful__stripe, .la-credit-card-plus-playful.la-on .la-credit-card-plus-playful__stripe { animation: la-credit-card-plus-playful-stripe 1.2s both; }
.la-credit-card-plus-playful:hover .la-credit-card-plus-playful__number, .la-credit-card-plus-playful.la-on .la-credit-card-plus-playful__number { animation: la-credit-card-plus-playful-number 1.2s both; }
.la-credit-card-plus-playful:hover .la-credit-card-plus-playful__fx-credit, .la-credit-card-plus-playful.la-on .la-credit-card-plus-playful__fx-credit { animation: la-credit-card-plus-playful-credit 1.2s both; }
.la-credit-card-plus-playful:hover .la-credit-card-plus-playful__fx-coin-1, .la-credit-card-plus-playful.la-on .la-credit-card-plus-playful__fx-coin-1 { animation: la-credit-card-plus-playful-coin-1 1.2s both; }
.la-credit-card-plus-playful:hover .la-credit-card-plus-playful__fx-coin-2, .la-credit-card-plus-playful.la-on .la-credit-card-plus-playful__fx-coin-2 { animation: la-credit-card-plus-playful-coin-2 1.2s both; }
@keyframes la-credit-card-plus-playful-card {
  0% { transform: none; animation-timing-function: steps(1, end); }
  19% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { transform: none; animation-timing-function: steps(1, end); }
  43% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-credit-card-plus-playful-plus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19% { transform: none; }
  26% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43% { transform: none; }
  100% { transform: none; }
}
@keyframes la-credit-card-plus-playful-stripe {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  45% { opacity: 0; animation-timing-function: steps(1, end); }
  77.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-credit-card-plus-playful-number {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  22% { opacity: 0; animation-timing-function: steps(1, end); }
  81.5% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-credit-card-plus-playful-credit {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  18% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: translateY(7px); }
  42% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { opacity: 1; transform: none; }
  70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  94.1% { opacity: 0; transform: translateY(14px); }
  100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-credit-card-plus-playful-coin-1 {
  0% { opacity: 0; transform: translate(12px, -10px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translate(12px, -10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21% { opacity: 1; transform: translate(12px, 8.5px); animation-timing-function: steps(1, end); }
  21.1% { opacity: 0; transform: translate(12px, 8.5px); }
  100% { opacity: 0; transform: translate(12px, 8.5px); }
}
@keyframes la-credit-card-plus-playful-coin-2 {
  0% { opacity: 0; transform: translate(12px, -10px); animation-timing-function: steps(1, end); }
  27% { opacity: 1; transform: translate(12px, -10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { opacity: 1; transform: translate(12px, 8.5px); animation-timing-function: steps(1, end); }
  45.1% { opacity: 0; transform: translate(12px, 8.5px); }
  100% { opacity: 0; transform: translate(12px, 8.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-plus-playful .la-credit-card-plus-playful__card, .la-credit-card-plus-playful .la-credit-card-plus-playful__plus, .la-credit-card-plus-playful .la-credit-card-plus-playful__stripe, .la-credit-card-plus-playful .la-credit-card-plus-playful__number, .la-credit-card-plus-playful .la-credit-card-plus-playful__fx-credit, .la-credit-card-plus-playful .la-credit-card-plus-playful__fx-coin-1, .la-credit-card-plus-playful .la-credit-card-plus-playful__fx-coin-2 { animation: none !important; } }
`

export function CreditCardPlusPlayfulIcon({ size = 24, animate, className, ...props }: CreditCardPlusPlayfulIconProps) {
  const id = `la-credit-card-plus-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-credit-card-plus-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M2 10h20M6 14h2" stroke="#000" />
          <path className="la-credit-card-plus-playful__plus" d="M16 17h6M19 14v6" stroke="#000" strokeWidth={6} />
        </mask>
        <clipPath id={`${id}-above`}><rect x="-12" y="-24" width="48" height="29" /></clipPath>
        <clipPath id={`${id}-card`}><rect x="2" y="5" width="20" height="14" rx="2" /></clipPath>
      </defs>
      <g className="la-credit-card-plus-playful__card">
        <path d="M22 11.354V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8.536" />
        <path className="la-credit-card-plus-playful__stripe" d="M22 10H2" />
        <path className="la-credit-card-plus-playful__number" d="M6 14h2" />
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-card)`}>
            <path className="la-credit-card-plus-playful__fx-credit" fill="currentColor" stroke="none" d="M0 5h24v14H0z" />
          </g>
        </g>
        <g className="la-credit-card-plus-playful__plus">
          <path d="M16 17h6" />
          <path d="M19 14v6" />
        </g>
      </g>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-credit-card-plus-playful__fx-coin-1" fill="currentColor" fillRule="evenodd" stroke="none" d="M-3.2 0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0zM-.6-1.6v3.2h1.2v-3.2z" />
        <path className="la-credit-card-plus-playful__fx-coin-2" fill="currentColor" fillRule="evenodd" stroke="none" d="M-3.2 0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0zM-.6-1.6v3.2h1.2v-3.2z" />
      </g>
    </svg>
  )
}

export default CreditCardPlusPlayfulIcon
