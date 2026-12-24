import { type SVGProps, useId } from 'react'

export interface CreditCardMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spent: the card fills up with credit, and each jab of the minus knocks a coin out of the top and takes half of it,
// until the card is empty.
const css = `
.la-credit-card-minus { overflow: visible; }
.la-credit-card-minus__fx-coin-1, .la-credit-card-minus__fx-coin-2 { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-credit-card-minus__fx-credit { opacity: 0; }
.la-credit-card-minus:hover .la-credit-card-minus__card, .la-credit-card-minus.la-on .la-credit-card-minus__card { animation: la-credit-card-minus-card 1.2s both; }
.la-credit-card-minus:hover .la-credit-card-minus__minus, .la-credit-card-minus.la-on .la-credit-card-minus__minus { animation: la-credit-card-minus-minus 1.2s both; }
.la-credit-card-minus:hover .la-credit-card-minus__stripe, .la-credit-card-minus.la-on .la-credit-card-minus__stripe { animation: la-credit-card-minus-stripe 1.2s both; }
.la-credit-card-minus:hover .la-credit-card-minus__number, .la-credit-card-minus.la-on .la-credit-card-minus__number { animation: la-credit-card-minus-number 1.2s both; }
.la-credit-card-minus:hover .la-credit-card-minus__fx-credit, .la-credit-card-minus.la-on .la-credit-card-minus__fx-credit { animation: la-credit-card-minus-credit 1.2s both; }
.la-credit-card-minus:hover .la-credit-card-minus__fx-coin-1, .la-credit-card-minus.la-on .la-credit-card-minus__fx-coin-1 { animation: la-credit-card-minus-coin-1 1.2s both; }
.la-credit-card-minus:hover .la-credit-card-minus__fx-coin-2, .la-credit-card-minus.la-on .la-credit-card-minus__fx-coin-2 { animation: la-credit-card-minus-coin-2 1.2s both; }
@keyframes la-credit-card-minus-card {
  0% { transform: none; animation-timing-function: steps(1, end); }
  30% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: none; animation-timing-function: steps(1, end); }
  57% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-credit-card-minus-minus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { transform: translateX(-3.5px); }
  33% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57% { transform: translateX(-3.5px); }
  60% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76% { transform: none; }
  100% { transform: none; }
}
@keyframes la-credit-card-minus-stripe {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8% { opacity: 0; animation-timing-function: steps(1, end); }
  31% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-credit-card-minus-number {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  58% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-credit-card-minus-credit {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16% { opacity: 1; transform: none; }
  30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { opacity: 1; transform: translateY(7px); }
  57% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  66.1% { opacity: 0; transform: translateY(14px); }
  100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-credit-card-minus-coin-1 {
  0% { opacity: 0; transform: translate(12px, 8.5px); animation-timing-function: steps(1, end); }
  29% { opacity: 1; transform: translate(12px, 8.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; transform: translate(12px, -3px); }
  46% { opacity: 1; transform: translate(12px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 0; transform: translate(12px, -10px) scale(0.6); }
  100% { opacity: 0; transform: translate(12px, -10px) scale(0.6); }
}
@keyframes la-credit-card-minus-coin-2 {
  0% { opacity: 0; transform: translate(12px, 8.5px); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: translate(12px, 8.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { opacity: 1; transform: translate(12px, -3px); }
  73% { opacity: 1; transform: translate(12px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 0; transform: translate(12px, -10px) scale(0.6); }
  100% { opacity: 0; transform: translate(12px, -10px) scale(0.6); }
}
@media (prefers-reduced-motion: reduce) { .la-credit-card-minus .la-credit-card-minus__card, .la-credit-card-minus .la-credit-card-minus__minus, .la-credit-card-minus .la-credit-card-minus__stripe, .la-credit-card-minus .la-credit-card-minus__number, .la-credit-card-minus .la-credit-card-minus__fx-credit, .la-credit-card-minus .la-credit-card-minus__fx-coin-1, .la-credit-card-minus .la-credit-card-minus__fx-coin-2 { animation: none !important; } }
`

export function CreditCardMinusIcon({ size = 24, animate, className, ...props }: CreditCardMinusIconProps) {
  const id = `la-credit-card-minus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-credit-card-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M2 10h20M6 14h2" stroke="#000" />
          <path className="la-credit-card-minus__minus" d="M16 17h6" stroke="#000" strokeWidth={6} />
        </mask>
        <clipPath id={`${id}-above`}><rect x="-12" y="-24" width="48" height="29" /></clipPath>
        <clipPath id={`${id}-card`}><rect x="2" y="5" width="20" height="14" rx="2" /></clipPath>
      </defs>
      <g className="la-credit-card-minus__card">
        <path d="M22 13V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8.536" />
        <path className="la-credit-card-minus__stripe" d="M22 10H2" />
        <path className="la-credit-card-minus__number" d="M6 14h2" />
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-card)`}>
            <path className="la-credit-card-minus__fx-credit" fill="currentColor" stroke="none" d="M0 5h24v14H0z" />
          </g>
        </g>
        <g className="la-credit-card-minus__minus">
          <path d="M16 17h6" />
        </g>
      </g>
      <g clipPath={`url(#${id}-above)`}>
        <path className="la-credit-card-minus__fx-coin-1" fill="currentColor" fillRule="evenodd" stroke="none" d="M-3.2 0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0zM-.6-1.6v3.2h1.2v-3.2z" />
        <path className="la-credit-card-minus__fx-coin-2" fill="currentColor" fillRule="evenodd" stroke="none" d="M-3.2 0a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0zM-.6-1.6v3.2h1.2v-3.2z" />
      </g>
    </svg>
  )
}

export default CreditCardMinusIcon
