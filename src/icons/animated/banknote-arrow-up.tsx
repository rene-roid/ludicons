import { useId, type SVGProps } from 'react'

export interface BanknoteArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money going out: the arrow crouches and kicks up, and a bill is shot up off the stack with it and
// keeps flying up out of the frame, thinning out as it goes.
const css = `
.la-banknote-arrow-up { overflow: visible; }
.la-banknote-arrow-up__fx-bill-1 { opacity: 0; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__fx-bill-1, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__fx-bill-1 { animation: la-banknote-arrow-up-travel 1.05s both; }
@keyframes la-banknote-arrow-up-travel {
  0%, 22% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  48% { opacity: 1; transform: translateY(-18px); animation-timing-function: cubic-bezier(.3, .6, .6, 1); }
  64% { opacity: 0; transform: translateY(-25px); animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 0; transform: none; }
}
.la-banknote-arrow-up__arrow { transform-box: view-box; transform-origin: 19px 22px; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__arrow, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__arrow { animation: la-banknote-arrow-up-launch 1.05s both; }
@keyframes la-banknote-arrow-up-launch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: scale(1.22, .72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: translateY(-.4px) scale(.9, 1.1); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: scale(1.12, .86); animation-timing-function: ease-in-out; }
  64% { transform: translateY(-.4px) scale(.98, 1.02); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-up .la-banknote-arrow-up__fx-bill-1, .la-banknote-arrow-up .la-banknote-arrow-up__arrow { animation: none !important; } }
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
        <clipPath id={`${uid}-stack`}>
          <path clipRule="evenodd" d="M-14-26h52v64h-52zM4 4.5h16a3.5 3.5 0 0 1 3.5 3.5v8a3.5 3.5 0 0 1-3.5 3.5H4a3.5 3.5 0 0 1-3.5-3.5V8A3.5 3.5 0 0 1 4 4.5z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-stack)`}>
        <rect className="la-banknote-arrow-up__fx-bill-1" width="20" height="12" x="2" y="6" rx="2" />
        <circle className="la-banknote-arrow-up__fx-bill-1" cx="12" cy="12" r="2" />
        <path className="la-banknote-arrow-up__fx-bill-1" d="M6 12h.01M18 12h.01" />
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
