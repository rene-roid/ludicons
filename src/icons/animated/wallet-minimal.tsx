import { type SVGProps, useId } from 'react'

export interface WalletMinimalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paying: a bank card slides up out of the wallet, stands there for a beat and slides back in, and the clasp is
// pressed shut on it.
const css = `
.la-wallet-minimal { overflow: visible; }
.la-wallet-minimal .la-wallet-minimal__fx-card { opacity: 0; }
.la-wallet-minimal:hover .la-wallet-minimal__fx-card, .la-wallet-minimal.la-on .la-wallet-minimal__fx-card { animation: la-wallet-minimal-fx-card 0.95s both; }
.la-wallet-minimal:hover .la-wallet-minimal__clasp, .la-wallet-minimal.la-on .la-wallet-minimal__clasp { animation: la-wallet-minimal-clasp 0.95s both; }
@keyframes la-wallet-minimal-fx-card {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.63%, 50.53% { opacity: 1; transform: translateY(-9.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84.21% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.32%, 100% { opacity: 0; transform: none; }
}
@keyframes la-wallet-minimal-clasp {
  0%, 63.16% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 82.11% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.95%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-wallet-minimal .la-wallet-minimal__fx-card, .la-wallet-minimal .la-wallet-minimal__clasp { animation: none !important; } }
`

export function WalletMinimalIcon({ size = 24, animate, className, ...props }: WalletMinimalIconProps) {
  const id = `la-wallet-minimal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wallet-minimal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-over`}>
          <path d="M0-10h24V7H0z" />
        </clipPath>
      </defs>
      <path className="la-wallet-minimal__clasp" d="M17 14h.01" />
      <path d="M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" />
      <g clipPath={`url(#${id}-over)`}>
        <path className="la-wallet-minimal__fx-card" fill="currentColor" stroke="none" d="M7.4 7h9.2a1.4 1.4 0 0 1 1.4 1.4V20H6V8.4A1.4 1.4 0 0 1 7.4 7zM8 9v2.3h3V9z" fillRule="evenodd" />
      </g>
    </svg>
  )
}

export default WalletMinimalIcon
