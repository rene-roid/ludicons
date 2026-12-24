import { useId, type SVGProps } from 'react'

export interface WalletCardsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tap to pay: a solid bank card is pushed up out of the wallet's pocket, sends out its contactless waves twice, beep, beep,
// and slides back down into its place.
const css = `
.la-wallet-cards { overflow: visible; }
.la-wallet-cards .la-wallet-cards__fx-card, .la-wallet-cards .la-wallet-cards__fx-hole, .la-wallet-cards .la-wallet-cards__fx-w1, .la-wallet-cards .la-wallet-cards__fx-w2 { opacity: 0; }
.la-wallet-cards:hover .la-wallet-cards__fx-card, .la-wallet-cards.la-on .la-wallet-cards__fx-card, .la-wallet-cards:hover .la-wallet-cards__fx-hole, .la-wallet-cards.la-on .la-wallet-cards__fx-hole { animation: la-wallet-cards-fx-card 1.25s steps(1, end) both; }
.la-wallet-cards:hover .la-wallet-cards__fx-card-in, .la-wallet-cards.la-on .la-wallet-cards__fx-card-in { animation: la-wallet-cards-fx-card-in 1.25s both; }
.la-wallet-cards:hover .la-wallet-cards__fx-w1, .la-wallet-cards.la-on .la-wallet-cards__fx-w1 { animation: la-wallet-cards-fx-w1 1.25s steps(1, end) both; }
.la-wallet-cards:hover .la-wallet-cards__fx-w2, .la-wallet-cards.la-on .la-wallet-cards__fx-w2 { animation: la-wallet-cards-fx-w2 1.25s steps(1, end) both; }
.la-wallet-cards:hover .la-wallet-cards__pocket, .la-wallet-cards.la-on .la-wallet-cards__pocket { animation: la-wallet-cards-pocket 1.25s both; }
@keyframes la-wallet-cards-fx-card {
  0% { opacity: 0; }
  8% { opacity: 1; }
  79.2%, 100% { opacity: 0; }
}
@keyframes la-wallet-cards-fx-card-in {
  0% { transform: translateY(13px); animation-timing-function: steps(1, end); }
  7.2% { transform: translateY(13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.4% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: none; animation-timing-function: steps(1, end); }
  68.8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { transform: translateY(13px); }
}
@keyframes la-wallet-cards-fx-w1 {
  0% { opacity: 0; }
  29.6% { opacity: 1; }
  44.8% { opacity: 0; }
  51.2% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-wallet-cards-fx-w2 {
  0% { opacity: 0; }
  34.4% { opacity: 1; }
  44.8% { opacity: 0; }
  56% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@keyframes la-wallet-cards-pocket {
  0% { transform: none; animation-timing-function: steps(1, end); }
  19.2% { transform: none; animation-timing-function: steps(1, end); }
  77.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.4% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wallet-cards .la-wallet-cards__fx-card, .la-wallet-cards .la-wallet-cards__fx-hole, .la-wallet-cards .la-wallet-cards__fx-card-in, .la-wallet-cards .la-wallet-cards__fx-w1, .la-wallet-cards .la-wallet-cards__fx-w2, .la-wallet-cards .la-wallet-cards__pocket { animation: none !important; } }
`

export function WalletCardsIcon({ size = 24, animate, className, ...props }: WalletCardsIconProps) {
  const id = `la-wallet-cards-${useId().replace(/\W/g, '')}`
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
      className={`la-wallet-cards${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-out`}><path d="M0-20h24v29H17.25a4 4 0 0 0-3.2 1.6l-.45.6a2 2 0 0 1-3.2 0l-.45-.6A4 4 0 0 0 6.75 9H0z" /></clipPath>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-wallet-cards__fx-hole" clipPath={`url(#${id}-out)`}><path className="la-wallet-cards__fx-card-in" fill="#000" stroke="#000" strokeWidth={2.8} d="M7 -2h10a1.6 1.6 0 0 1 1.6 1.6V15H5.4V-.4A1.6 1.6 0 0 1 7-2z" /></g>
        </mask>
        <mask id={`${id}-stripe`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path stroke="#000" strokeWidth={2} strokeLinecap="butt" d="M4 2.2h16" /><path stroke="#000" strokeWidth={1.5} d="M8.4 6h2.4" />
        </mask>
      </defs>
      <g mask={`url(#${id}-gap)`}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 7h18" />
      </g>
      <path className="la-wallet-cards__pocket" d="M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21" />
      <g className="la-wallet-cards__fx-card" clipPath={`url(#${id}-out)`}>
        <g className="la-wallet-cards__fx-card-in"><path className="la-wallet-cards__fx-card-in-art" mask={`url(#${id}-stripe)`} fill="currentColor" stroke="none" d="M7 -2h10a1.6 1.6 0 0 1 1.6 1.6V15H5.4V-.4A1.6 1.6 0 0 1 7-2z" /></g>
      </g>
      <path className="la-wallet-cards__fx-w1" d="M8.6-5.2a5 5 0 0 1 6.8 0" />
      <path className="la-wallet-cards__fx-w2" d="M6-8.4a9 9 0 0 1 12 0" />
    </svg>
  )
}

export default WalletCardsIcon
