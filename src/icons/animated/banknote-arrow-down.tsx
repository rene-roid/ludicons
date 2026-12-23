import { useId, type SVGProps } from 'react'

export interface BanknoteArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money coming down: the note is raised together with the arrow, then slips back down and leaves a second bill hanging
// above it; the arrow strikes, and the bill drops down behind the note with a thud that knocks it.
const css = `
.la-banknote-arrow-down .la-banknote-arrow-down__fx-bill { opacity: 0; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__note, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__note { animation: la-banknote-arrow-down-raise 1.1s both; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__fx-bill, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__fx-bill { animation: la-banknote-arrow-down-bill 1.1s both; }
.la-banknote-arrow-down:hover .la-banknote-arrow-down__arrow, .la-banknote-arrow-down.la-on .la-banknote-arrow-down__arrow { animation: la-banknote-arrow-down-strike 1.1s both; }
@keyframes la-banknote-arrow-down-raise {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 26% { transform: translateY(-4.5px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  43%, 63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67%, 71% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-banknote-arrow-down-bill {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  43%, 53% { opacity: 1; transform: translateY(-4.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-arrow-down-strike {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 53% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 71% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-down .la-banknote-arrow-down__note, .la-banknote-arrow-down .la-banknote-arrow-down__fx-bill, .la-banknote-arrow-down .la-banknote-arrow-down__arrow { animation: none !important; } }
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
        {/* the second bill lies behind the note: it only shows outside the note's outline */}
        <clipPath id={`${uid}-stack`}>
          <path clipRule="evenodd" d="M-14-26h52v64h-52zM4 4.5h16a3.5 3.5 0 0 1 3.5 3.5v8a3.5 3.5 0 0 1-3.5 3.5H4a3.5 3.5 0 0 1-3.5-3.5V8A3.5 3.5 0 0 1 4 4.5z" />
        </clipPath>
      </defs>
      <g className="la-banknote-arrow-down__note">
        <g clipPath={`url(#${uid}-stack)`}>
          <rect className="la-banknote-arrow-down__fx-bill" width="20" height="12" x="2" y="6" rx="2" />
        </g>
        <path d="M12 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
        <path d="M18 12h.01" />
        <path d="M6 12h.01" />
        <circle cx="12" cy="12" r="2" />
      </g>
      <g className="la-banknote-arrow-down__arrow">
        <path d="m16 19 3 3 3-3" />
        <path d="M19 16v6" />
      </g>
    </svg>
  )
}

export default BanknoteArrowDownIcon
