import { type SVGProps, useId } from 'react'

export interface WalletIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paying: a banknote slides up out of the wallet, stands there for a beat and slides back in, and the flap turns
// solid as it is pressed shut on it.
const css = `
.la-wallet { overflow: visible; }
.la-wallet .la-wallet__fx-tab { transform-box: view-box; transform-origin: 21px 14px; }
.la-wallet .la-wallet__fx-note, .la-wallet .la-wallet__fx-tab { opacity: 0; }
.la-wallet:hover .la-wallet__fx-note, .la-wallet.la-on .la-wallet__fx-note { animation: la-wallet-fx-note 0.95s both; }
.la-wallet:hover .la-wallet__fx-tab, .la-wallet.la-on .la-wallet__fx-tab { animation: la-wallet-fx-tab 0.95s both; }
@keyframes la-wallet-fx-note {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.63%, 50.53% { opacity: 1; transform: translateY(-7.6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84.21% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.32%, 100% { opacity: 0; transform: none; }
}
@keyframes la-wallet-fx-tab {
  0%, 58.95% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.89%, 81.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.95%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-wallet .la-wallet__fx-note, .la-wallet .la-wallet__fx-tab { animation: none !important; } }
`

export function WalletIcon({ size = 24, animate, className, ...props }: WalletIconProps) {
  const id = `la-wallet-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wallet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-over`}>
          <path d="M0-12h24V3H0z" />
        </clipPath>
      </defs>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
      <g clipPath={`url(#${id}-over)`}>
        <path className="la-wallet__fx-note" fill="currentColor" stroke="none" fillRule="evenodd" d="M6 3.2h11a1 1 0 0 1 1 1v9H5v-9a1 1 0 0 1 1-1zM11.5 5.3a2 2 0 1 0 0 4 2 2 0 1 0 0-4z" />
      </g>
      <path className="la-wallet__fx-tab" fill="currentColor" stroke="none" d="M21 12h-3a2 2 0 0 0 0 4h3z" />
    </svg>
  )
}

export default WalletIcon
