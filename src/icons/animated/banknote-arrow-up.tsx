import { useId, type SVGProps } from 'react'

export interface BanknoteArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money going up: the arrow crouches and springs, and a second bill shoots up from behind the note; the note climbs up
// after it until it has caught it, then everything glides back down together.
const css = `
.la-banknote-arrow-up .la-banknote-arrow-up__fx-bill { opacity: 0; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__note, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__note { animation: la-banknote-arrow-up-climb 1.1s both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__fx-bill, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__fx-bill { animation: la-banknote-arrow-up-bill 1.1s both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__arrow, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__arrow { animation: la-banknote-arrow-up-launch 1.1s both; }
@keyframes la-banknote-arrow-up-climb {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  58%, 64% { transform: translateY(-4.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-banknote-arrow-up-bill {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27%, 40% { opacity: 1; transform: translateY(-4.5px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  58% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  59%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-arrow-up-launch {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  13% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27%, 64% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-up .la-banknote-arrow-up__note, .la-banknote-arrow-up .la-banknote-arrow-up__fx-bill, .la-banknote-arrow-up .la-banknote-arrow-up__arrow { animation: none !important; } }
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
        {/* the second bill lies behind the note: it only shows outside the note's outline */}
        <clipPath id={`${uid}-stack`}>
          <path clipRule="evenodd" d="M-14-26h52v64h-52zM4 4.5h16a3.5 3.5 0 0 1 3.5 3.5v8a3.5 3.5 0 0 1-3.5 3.5H4a3.5 3.5 0 0 1-3.5-3.5V8A3.5 3.5 0 0 1 4 4.5z" />
        </clipPath>
      </defs>
      <g className="la-banknote-arrow-up__note">
        <g clipPath={`url(#${uid}-stack)`}>
          <rect className="la-banknote-arrow-up__fx-bill" width="20" height="12" x="2" y="6" rx="2" />
        </g>
        <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
        <path d="M18 12h.01" />
        <path d="M6 12h.01" />
        <circle cx="12" cy="12" r="2" />
      </g>
      <g className="la-banknote-arrow-up__arrow">
        <path d="M19 22v-6" />
        <path d="m22 19-3-3-3 3" />
      </g>
    </svg>
  )
}

export default BanknoteArrowUpIcon
