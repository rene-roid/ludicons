import { useId, type SVGProps } from 'react'

export interface BanknoteCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment approved: the bills fan out and snap shut like banknote, and as they slam together the tick is
// quickly re-ticked, short stroke first, and pops.
const css = `
.la-banknote-check { overflow: visible; }
.la-banknote-check__fx-bill-1, .la-banknote-check__fx-bill-2 { opacity: 0; transform-box: view-box; transform-origin: 3px 17px; }
.la-banknote-check__bill { transform-box: view-box; transform-origin: 3px 17px; }
.la-banknote-check:hover .la-banknote-check__fx-bill-1, .la-banknote-check.la-on .la-banknote-check__fx-bill-1 { animation: la-banknote-check-fan-1 1.1s both; }
.la-banknote-check:hover .la-banknote-check__fx-bill-2, .la-banknote-check.la-on .la-banknote-check__fx-bill-2 { animation: la-banknote-check-fan-2 1.1s both; }
.la-banknote-check:hover .la-banknote-check__bill, .la-banknote-check.la-on .la-banknote-check__bill { animation: la-banknote-check-knock 1.1s both; }
@keyframes la-banknote-check-fan-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: translateX(1px) rotate(-14deg); animation-timing-function: ease-in-out; }
  33% { opacity: 1; transform: translateX(.8px) rotate(-11deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: translateX(.9px) rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-check-fan-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { opacity: 1; transform: translateX(1.8px) rotate(-28deg); animation-timing-function: ease-in-out; }
  37% { opacity: 1; transform: translateX(1.5px) rotate(-22deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: translateX(1.6px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-check-knock {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  69% { transform: rotate(-1.6deg); animation-timing-function: ease-in-out; }
  79% { transform: rotate(.6deg); animation-timing-function: ease-in-out; }
  89%, 100% { transform: none; }
}
.la-banknote-check__check { transform-box: fill-box; transform-origin: center; }
.la-banknote-check:hover .la-banknote-check__check, .la-banknote-check.la-on .la-banknote-check__check { animation: la-banknote-check-tick 1.1s both; }
@keyframes la-banknote-check-tick {
  0%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  50%, 53% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: ease-out; }
  66% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.3) rotate(-6deg); animation-timing-function: ease-in-out; }
  85% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.94); animation-timing-function: ease-in-out; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-check .la-banknote-check__bill, .la-banknote-check .la-banknote-check__fx-bill-1, .la-banknote-check .la-banknote-check__fx-bill-2, .la-banknote-check .la-banknote-check__check { animation: none !important; } }
`

export function BanknoteCheckIcon({ size = 24, animate, className, ...props }: BanknoteCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-banknote-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-stack`} maskUnits="userSpaceOnUse" x="-14" y="-14" width="52" height="52">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <rect x="1" y="5" width="22" height="14" rx="3" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-stack)`}>
        <rect className="la-banknote-check__fx-bill-2" width="20" height="12" x="2" y="6" rx="2" />
        <rect className="la-banknote-check__fx-bill-1" width="20" height="12" x="2" y="6" rx="2" />
      </g>
      <g className="la-banknote-check__bill">
        <path d="M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875" />
        <path className="la-banknote-check__check" pathLength={1} d="m16 19 2 2 4-4" />
        <path d="M18 12h.01" />
        <path d="M6 12h.01" />
        <circle cx="12" cy="12" r="2" />
      </g>
    </svg>
  )
}

export default BanknoteCheckIcon
