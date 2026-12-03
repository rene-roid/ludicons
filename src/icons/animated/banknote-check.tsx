import { useId, type SVGProps } from 'react'

export interface BanknoteCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment approved: the bills fan out and snap shut like banknote, and as they slam together the tick is
// quickly re-ticked, short stroke first, and pops.
const css = `
.la-banknote-check__fx-bill-1, .la-banknote-check__fx-bill-2 { opacity: 0; transform-box: view-box; transform-origin: 3px 17px; }
.la-banknote-check__bill { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-check:hover .la-banknote-check__fx-bill-1, .la-banknote-check.la-on .la-banknote-check__fx-bill-1 { animation: la-banknote-check-fan-1 1.1s both; }
.la-banknote-check:hover .la-banknote-check__fx-bill-2, .la-banknote-check.la-on .la-banknote-check__fx-bill-2 { animation: la-banknote-check-fan-2 1.1s both; }
.la-banknote-check:hover .la-banknote-check__bill, .la-banknote-check.la-on .la-banknote-check__bill { animation: la-banknote-check-thwack 1.1s both; }
@keyframes la-banknote-check-fan-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; transform: translateX(.7px) rotate(-10deg); animation-timing-function: ease-in-out; }
  35% { opacity: 1; transform: translateX(.5px) rotate(-7.5deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: translateX(.6px) rotate(-8.5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-check-fan-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29% { opacity: 1; transform: translateX(1.1px) rotate(-14.5deg); animation-timing-function: ease-in-out; }
  38% { opacity: 1; transform: translateX(.9px) rotate(-12.2deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: translateX(1px) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-check-thwack {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: translateY(.5px) scale(1.01, .96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 46% { transform: none; animation-timing-function: ease-in; }
  53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateY(.4px) scale(1.03, .9) rotate(-1.5deg); animation-timing-function: ease-in-out; }
  66% { transform: scale(.99, 1.03) rotate(.8deg); animation-timing-function: ease-in-out; }
  76% { transform: scale(1.01, .99); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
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
        <mask id={`${uid}-stack`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="white" />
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
