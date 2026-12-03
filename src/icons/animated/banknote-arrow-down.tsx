import { useId, type SVGProps } from 'react'

export interface BanknoteArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money coming in: the arrow winds up, a whole bill drops in from above the frame and lands on the stack as the arrow
// stabs down; the stack thuds under it and the arrow squashes at the bottom before it settles.
const css = `
.la-banknote-arrow-down { overflow: visible; }
.la-banknote-arrow-down__fx-bill-1 { opacity: 0; }
.la-banknote-arrow-down__bill { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__fx-bill-1, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__fx-bill-1 { animation: la-banknote-arrow-down-travel 1.05s both; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__bill, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__bill { animation: la-banknote-arrow-down-thud 1.05s both; }
@keyframes la-banknote-arrow-down-travel {
  0%, 12% { opacity: 0; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: translateY(-20px); animation-timing-function: cubic-bezier(.55, 0, 1, .5); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-arrow-down-thud {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(.6px) scale(1.03, .88); animation-timing-function: ease-in-out; }
  56% { transform: translateY(-.4px) scale(.99, 1.03); animation-timing-function: ease-in-out; }
  66% { transform: scale(1.01, .99); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
.la-banknote-arrow-down__arrow { transform-box: view-box; transform-origin: 19px 22px; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__arrow, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__arrow { animation: la-banknote-arrow-down-stab 1.05s both; }
@keyframes la-banknote-arrow-down-stab {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 31% { transform: translateY(-2px) scale(.88, 1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px) scale(1.24, .72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(-.9px) scale(.94, 1.08); animation-timing-function: ease-in-out; }
  63% { transform: translateY(.3px) scale(1.05, .95); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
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
        <mask id={`${uid}-stack`} maskUnits="userSpaceOnUse" x="-14" y="-26" width="52" height="64">
          <rect x="-14" y="-26" width="52" height="64" fill="white" />
          <rect x=".6" y="4.6" width="22.8" height="14.8" rx="3.2" fill="black" />
          <rect x="-14" y="4.6" width="16" height="26" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-stack)`}>
        <rect className="la-banknote-arrow-down__fx-bill-1" width="20" height="12" x="2" y="6" rx="2" />
        <circle className="la-banknote-arrow-down__fx-bill-1" cx="12" cy="12" r="2" />
        <path className="la-banknote-arrow-down__fx-bill-1" d="M6 12h.01M18 12h.01" />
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
