import { useId, type SVGProps } from 'react'

export interface BanknoteCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment approved: the bills fan out like banknote; as they snap shut the tick rears up big and is
// stamped down hard with a twist, overshoots and settles.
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
  20% { opacity: 1; transform: translateX(1px) rotate(-14deg); animation-timing-function: ease-in-out; }
  28% { opacity: 1; transform: translateX(.6px) rotate(-8deg); animation-timing-function: ease-in-out; }
  36% { opacity: 1; transform: translateX(1px) rotate(-14deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: translateX(.7px) rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-check-fan-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23% { opacity: 1; transform: translateX(1.8px) rotate(-28deg); animation-timing-function: ease-in-out; }
  31% { opacity: 1; transform: translateX(1.2px) rotate(-18deg); animation-timing-function: ease-in-out; }
  39% { opacity: 1; transform: translateX(1.8px) rotate(-27deg); animation-timing-function: ease-in-out; }
  46% { opacity: 1; transform: translateX(1.4px) rotate(-21deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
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
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-1.4px) scale(1.6) rotate(-12deg); animation-timing-function: ease-in-out; }
  53% { transform: translateY(-1.4px) scale(1.65) rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58% { transform: scale(.78) rotate(2deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 72% { transform: scale(1.16) rotate(-3deg); animation-timing-function: ease-in-out; }
  82% { transform: scale(.96); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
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
        <mask id={`${uid}-stack`} maskUnits="userSpaceOnUse" x="-14" y="-26" width="52" height="64">
          <rect x="-14" y="-26" width="52" height="64" fill="white" />
          <rect x=".6" y="4.6" width="22.8" height="14.8" rx="3.2" fill="black" />
          <rect x="-14" y="4.6" width="16" height="26" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-stack)`}>
        <rect className="la-banknote-check__fx-bill-2" width="20" height="12" x="2" y="6" rx="2" />
        <rect className="la-banknote-check__fx-bill-1" width="20" height="12" x="2" y="6" rx="2" />
      </g>
      <g className="la-banknote-check__bill">
        <path d="M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875" />
        <path className="la-banknote-check__check" d="m16 19 2 2 4-4" />
        <path d="M18 12h.01" />
        <path d="M6 12h.01" />
        <circle cx="12" cy="12" r="2" />
      </g>
    </svg>
  )
}

export default BanknoteCheckIcon
