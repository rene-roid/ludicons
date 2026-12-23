import { useId, type SVGProps } from 'react'

export interface PiggyBankIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saving up: three coins drop into the slot on its back, one after another, and with each one the pig bobs and the savings
// inside it rise, until it is full to the brim and beams with a happy eye. Then the savings are spent and it empties.
const css = `
.la-piggy-bank { overflow: visible; }
.la-piggy-bank .la-piggy-bank__fx-coin-1, .la-piggy-bank .la-piggy-bank__fx-coin-2, .la-piggy-bank .la-piggy-bank__fx-coin-3 { opacity: 0; }
.la-piggy-bank .la-piggy-bank__fx-money { opacity: 0; transform: translateY(24px); }
.la-piggy-bank .la-piggy-bank__fx-smile { opacity: 0; }
.la-piggy-bank:hover .la-piggy-bank__pig, .la-piggy-bank.la-on .la-piggy-bank__pig { animation: la-piggy-bank-pig 1.2s both; }
.la-piggy-bank:hover .la-piggy-bank__fx-coin-1, .la-piggy-bank.la-on .la-piggy-bank__fx-coin-1 { animation: la-piggy-bank-fx-coin-1 1.2s both; }
.la-piggy-bank:hover .la-piggy-bank__fx-coin-2, .la-piggy-bank.la-on .la-piggy-bank__fx-coin-2 { animation: la-piggy-bank-fx-coin-2 1.2s both; }
.la-piggy-bank:hover .la-piggy-bank__fx-coin-3, .la-piggy-bank.la-on .la-piggy-bank__fx-coin-3 { animation: la-piggy-bank-fx-coin-3 1.2s both; }
.la-piggy-bank:hover .la-piggy-bank__fx-money, .la-piggy-bank.la-on .la-piggy-bank__fx-money { animation: la-piggy-bank-fx-money 1.2s both; }
.la-piggy-bank:hover .la-piggy-bank__eye, .la-piggy-bank.la-on .la-piggy-bank__eye { animation: la-piggy-bank-eye 1.2s both; }
.la-piggy-bank:hover .la-piggy-bank__fx-smile, .la-piggy-bank.la-on .la-piggy-bank__fx-smile { animation: la-piggy-bank-fx-smile 1.2s both; }
@keyframes la-piggy-bank-pig {
  0%, 14.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 31.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 48.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-piggy-bank-fx-coin-1 {
  0% { opacity: 0; transform: translateY(-8px); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: translateY(-8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { opacity: 1; transform: translateY(6px); animation-timing-function: steps(1, end); }
  17.1%, 100% { opacity: 0; transform: translateY(6px); }
}
@keyframes la-piggy-bank-fx-coin-2 {
  0% { opacity: 0; transform: translateY(-8px); animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: translateY(-8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { opacity: 1; transform: translateY(6px); animation-timing-function: steps(1, end); }
  34.1%, 100% { opacity: 0; transform: translateY(6px); }
}
@keyframes la-piggy-bank-fx-coin-3 {
  0% { opacity: 0; transform: translateY(-8px); animation-timing-function: steps(1, end); }
  37% { opacity: 1; transform: translateY(-8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  51% { opacity: 1; transform: translateY(6px); animation-timing-function: steps(1, end); }
  51.1%, 100% { opacity: 0; transform: translateY(6px); }
}
@keyframes la-piggy-bank-fx-money {
  0%, 15% { opacity: 1; transform: translateY(24px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23%, 32% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 49% { opacity: 1; transform: translateY(11.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translateY(24px); }
}
@keyframes la-piggy-bank-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 1; }
}
@keyframes la-piggy-bank-fx-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  89%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-piggy-bank .la-piggy-bank__pig, .la-piggy-bank .la-piggy-bank__fx-coin-1, .la-piggy-bank .la-piggy-bank__fx-coin-2, .la-piggy-bank .la-piggy-bank__fx-coin-3, .la-piggy-bank .la-piggy-bank__fx-money, .la-piggy-bank .la-piggy-bank__eye, .la-piggy-bank .la-piggy-bank__fx-smile { animation: none !important; } }
`

export function PiggyBankIcon({ size = 24, animate, className, ...props }: PiggyBankIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
        <clipPath id={`la-piggy-bank-body-${id}`}><path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" /></clipPath>
        <mask id={`la-piggy-bank-slot-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60"><rect x="-12" y="-24" width="48" height="28.5" fill="#fff" stroke="none" /></mask>
        <mask id={`la-piggy-bank-face-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-piggy-bank__fx-smile" d="M14.2 10.6a1.8 1.8 0 0 1 3.6 0" stroke="#000" strokeWidth={1.5} />
        </mask>
      </defs>
      {/* the coins, hidden by the pig's back as they slip through it */}
      <g mask={`url(#la-piggy-bank-slot-${id})`}>
        <circle className="la-piggy-bank__fx-coin-1" fill="currentColor" stroke="none" cx="11.4" cy="2" r="2.5" />
        <circle className="la-piggy-bank__fx-coin-2" fill="currentColor" stroke="none" cx="11.4" cy="2" r="2.5" />
        <circle className="la-piggy-bank__fx-coin-3" fill="currentColor" stroke="none" cx="11.4" cy="2" r="2.5" />
      </g>
      <g className="la-piggy-bank__pig">
        <g clipPath={`url(#la-piggy-bank-body-${id})`}>
          <g mask={`url(#la-piggy-bank-face-${id})`}>
            <rect className="la-piggy-bank__fx-money" fill="currentColor" stroke="none" x="0" y="0" width="24" height="24" />
          </g>
        </g>
        <path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" />
        <path className="la-piggy-bank__eye" d="M16 10h.01" />
        <path d="M2 8v1a2 2 0 0 0 2 2h1" />
      </g>
    </svg>
  )
}

export default PiggyBankIcon
