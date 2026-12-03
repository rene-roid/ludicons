import { useId, type SVGProps } from 'react'

export interface BanknoteArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money going out: the arrow crouches and shoots up, and a second bill shoots up out of the stack with it,
// hangs above it, then sinks slowly back in as the arrow settles.
const css = `
.la-banknote-arrow-up__fx-bill-1 { opacity: 0; }
.la-banknote-arrow-up__bill { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__fx-bill-1, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__fx-bill-1 { animation: la-banknote-arrow-up-slide-1 1.1s both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__bill, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__bill { animation: la-banknote-arrow-up-thwack 1.1s both; }
@keyframes la-banknote-arrow-up-slide-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; transform: translateY(-4.6px); animation-timing-function: ease-in-out; }
  36%, 46% { opacity: 1; transform: translateY(-4px); animation-timing-function: ease-in-out; }
  80% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-arrow-up-thwack {
  0%, 8% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateY(.5px) scale(1.02, .94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translateY(-.4px) scale(.99, 1.02); animation-timing-function: ease-in-out; }
  34%, 100% { transform: none; }
}
.la-banknote-arrow-up__arrow { transform-box: view-box; transform-origin: 19px 22px; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__arrow, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__arrow { animation: la-banknote-arrow-up-launch 1.1s both; }
@keyframes la-banknote-arrow-up-launch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: scale(1.16, .76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translateY(-1.8px) scale(.88, 1.1); animation-timing-function: ease-in-out; }
  36%, 46% { transform: translateY(-1.4px); animation-timing-function: ease-in-out; }
  72% { transform: scale(1.06, .92); animation-timing-function: ease-in-out; }
  84% { transform: translateY(-.2px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-up .la-banknote-arrow-up__bill, .la-banknote-arrow-up .la-banknote-arrow-up__fx-bill-1, .la-banknote-arrow-up .la-banknote-arrow-up__arrow { animation: none !important; } }
`

export function BanknoteArrowUpIcon({ size = 24, animate, className, ...props }: BanknoteArrowUpIconProps) {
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
      className={`la-banknote-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
        <rect className="la-banknote-arrow-up__fx-bill-1" width="20" height="12" x="2" y="6" rx="2" />
      </g>
      <g className="la-banknote-arrow-up__bill">
        <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
        <path d="M18 12h.01" />
        <path d="M6 12h.01" />
        <circle cx="12" cy="12" r="2" />
        <g className="la-banknote-arrow-up__arrow">
          <path d="M19 22v-6" />
          <path d="m22 19-3-3-3 3" />
        </g>
      </g>
    </svg>
  )
}

export default BanknoteArrowUpIcon
