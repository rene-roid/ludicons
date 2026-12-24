import { type SVGProps, useId } from 'react'

export interface PiggyBankIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saving up: two coins drop through the slot in its back, one after the other, and the savings rise inside it, first half way, then to the
// brim. After a beat they sink away again.
const css = `
.la-piggy-bank { overflow: visible; }
.la-piggy-bank .la-piggy-bank__fx-coin-1, .la-piggy-bank .la-piggy-bank__fx-coin-2, .la-piggy-bank .la-piggy-bank__fx-money { opacity: 0; }
.la-piggy-bank .la-piggy-bank__fx-coin-1, .la-piggy-bank .la-piggy-bank__fx-coin-2 { transform-box: view-box; transform-origin: 11.4px 2px; }
.la-piggy-bank:hover .la-piggy-bank__fx-coin-1, .la-piggy-bank.la-on .la-piggy-bank__fx-coin-1 { animation: la-piggy-bank-fx-coin-1 1.05s both; }
.la-piggy-bank:hover .la-piggy-bank__fx-coin-2, .la-piggy-bank.la-on .la-piggy-bank__fx-coin-2 { animation: la-piggy-bank-fx-coin-2 1.05s both; }
.la-piggy-bank:hover .la-piggy-bank__eye, .la-piggy-bank.la-on .la-piggy-bank__eye { animation: la-piggy-bank-eye 1.05s both; }
.la-piggy-bank:hover .la-piggy-bank__fx-money, .la-piggy-bank.la-on .la-piggy-bank__fx-money { animation: la-piggy-bank-fx-money 1.05s both; }
@keyframes la-piggy-bank-fx-coin-1 {
  0% { opacity: 0; transform: translateY(-4px) scale(0); animation-timing-function: steps(1, end); }
  0% { opacity: 1; transform: translateY(-4px) scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  10.48% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  24.76% { opacity: 1; transform: translateY(5.5px); animation-timing-function: steps(1, end); }
  24.86%, 100% { opacity: 0; transform: none; }
}
@keyframes la-piggy-bank-fx-coin-2 {
  0% { opacity: 0; transform: translateY(-4px) scale(0); animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; transform: translateY(-4px) scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  32.38% { opacity: 1; transform: translateY(-4px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  46.67% { opacity: 1; transform: translateY(5.5px); animation-timing-function: steps(1, end); }
  46.76%, 100% { opacity: 0; transform: none; }
}
@keyframes la-piggy-bank-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  46.86% { opacity: 0; animation-timing-function: steps(1, end); }
  84.38%, 100% { opacity: 1; }
}
@keyframes la-piggy-bank-fx-money {
  0% { opacity: 1; transform: translateY(22px); animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; transform: translateY(22px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  41.9% { opacity: 1; transform: translateY(12px); animation-timing-function: steps(1, end); }
  43.81% { opacity: 1; transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  64.76%, 72.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97.14% { opacity: 1; transform: translateY(22px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-piggy-bank .la-piggy-bank__fx-coin-1, .la-piggy-bank .la-piggy-bank__fx-coin-2, .la-piggy-bank .la-piggy-bank__eye, .la-piggy-bank .la-piggy-bank__fx-money { animation: none !important; } }
`

export function PiggyBankIcon({ size = 24, animate, className, ...props }: PiggyBankIconProps) {
  const id = `la-piggy-bank-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-piggy-bank${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-body`}>
          <path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" />
        </clipPath>
        <clipPath id={`${id}-slot`}>
          <path d="M0-12h24V4.5H0z" />
        </clipPath>
        <mask id={`${id}-eye`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M16 10h.01" stroke="#000" strokeWidth={2.4} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-slot)`} fill="currentColor" stroke="none">
        <circle className="la-piggy-bank__fx-coin-1" cx="11.4" cy="2" r="2.5" />
        <circle className="la-piggy-bank__fx-coin-2" cx="11.4" cy="2" r="2.5" />
      </g>
      <g clipPath={`url(#${id}-body)`}>
        <g mask={`url(#${id}-eye)`}>
          <path className="la-piggy-bank__fx-money" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
        </g>
      </g>
      <path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" />
      <path className="la-piggy-bank__eye" d="M16 10h.01" />
      <path d="M2 8v1a2 2 0 0 0 2 2h1" />
    </svg>
  )
}

export default PiggyBankIcon
