import { useId, type SVGProps } from 'react'

export interface BanknoteArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money coming in: a second bill rises up out of the stack, hangs above it, then is slammed down into it as the
// arrow is driven down; the stack thuds and the arrow squashes at the bottom before it settles.
const css = `
.la-banknote-arrow-down__fx-bill-1 { opacity: 0; }
.la-banknote-arrow-down__bill { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__fx-bill-1, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__fx-bill-1 { animation: la-banknote-arrow-down-slide-1 1.1s both; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__bill, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__bill { animation: la-banknote-arrow-down-thwack 1.1s both; }
@keyframes la-banknote-arrow-down-slide-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, .7, .4, 1); }
  30%, 38% { opacity: 1; transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  46%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-arrow-down-thwack {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(.5px) scale(1.03, .9); animation-timing-function: ease-in-out; }
  60% { transform: scale(.99, 1.03); animation-timing-function: ease-in-out; }
  70% { transform: scale(1.01, .99); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
.la-banknote-arrow-down__arrow { transform-box: view-box; transform-origin: 19px 22px; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__arrow, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__arrow { animation: la-banknote-arrow-down-stab 1.1s both; }
@keyframes la-banknote-arrow-down-stab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30%, 38% { transform: translateY(-1.8px) scale(.9, 1.06); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { transform: translateY(.8px) scale(1.2, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateY(-.8px) scale(.95, 1.06); animation-timing-function: ease-in-out; }
  66% { transform: translateY(.25px) scale(1.04, .96); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-down .la-banknote-arrow-down__bill, .la-banknote-arrow-down .la-banknote-arrow-down__fx-bill-1, .la-banknote-arrow-down .la-banknote-arrow-down__arrow { animation: none !important; } }
`

export function BanknoteArrowDownIcon({ size = 24, animate, className, ...props }: BanknoteArrowDownIconProps) {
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
      className={`la-banknote-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <rect className="la-banknote-arrow-down__fx-bill-1" width="20" height="12" x="2" y="6" rx="2" />
      </g>
      <g className="la-banknote-arrow-down__bill">
        <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
        <path d="M18 12h.01" />
        <path d="M6 12h.01" />
        <circle cx="12" cy="12" r="2" />
        <g className="la-banknote-arrow-down__arrow">
          <path d="m16 19 3 3 3-3" />
          <path d="M19 16v6" />
        </g>
      </g>
    </svg>
  )
}

export default BanknoteArrowDownIcon
