import { type SVGProps, useId } from 'react'

export interface WalletMinimalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Paying: a solid bank card slides up out of the wallet, stands there for a beat, and drops back in with a
// thump that presses the clasp shut.
const css = `
.la-wallet-minimal .la-wallet-minimal__fx-card { opacity: 0; }
.la-wallet-minimal { overflow: visible; }
.la-wallet-minimal:hover .la-wallet-minimal__wallet, .la-wallet-minimal.la-on .la-wallet-minimal__wallet { animation: la-wallet-minimal-dip 0.9s both; }
.la-wallet-minimal:hover .la-wallet-minimal__fx-card, .la-wallet-minimal.la-on .la-wallet-minimal__fx-card { animation: la-wallet-minimal-card 0.9s both; }
.la-wallet-minimal:hover .la-wallet-minimal__clasp, .la-wallet-minimal.la-on .la-wallet-minimal__clasp { animation: la-wallet-minimal-clasp 0.9s both; }
@keyframes la-wallet-minimal-dip {
  0%, 66.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.89%, 100% { transform: none; }
}
@keyframes la-wallet-minimal-card {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  2.22% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 50% { transform: translateY(-9.4px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  66.67% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  67.78%, 100% { transform: none; opacity: 0; }
}
@keyframes la-wallet-minimal-clasp {
  0%, 65.56% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.22%, 77.78% { stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-wallet-minimal .la-wallet-minimal__wallet, .la-wallet-minimal .la-wallet-minimal__fx-card, .la-wallet-minimal .la-wallet-minimal__clasp { animation: none !important; } }
`

export function WalletMinimalIcon({ size = 24, animate, className, ...props }: WalletMinimalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const overId = `la-wallet-minimal-over-${uid}`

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
        <clipPath id={overId}>
          <path d="M0-10h24V7H0z" />
        </clipPath>
      </defs>
      <g className="la-wallet-minimal__wallet">
        <path className="la-wallet-minimal__clasp" d="M17 14h.01" />
        <path d="M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" />
        <g clipPath={`url(#${overId})`}>
          <path className="la-wallet-minimal__fx-card" fill="currentColor" stroke="none" d="M7.4 7h9.2a1.4 1.4 0 0 1 1.4 1.4V20H6V8.4A1.4 1.4 0 0 1 7.4 7zM8 9v2.3h3V9z" fillRule="evenodd" />
        </g>
      </g>
    </svg>
  )
}

export default WalletMinimalIcon
