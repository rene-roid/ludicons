import { useId, type SVGProps } from 'react'

export interface BanknoteArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money going out: the arrow crouches and shoots up, and a bill is pulled up off the stack with it and
// flies away up out of the frame; the stack springs up from the tug and settles.
const css = `
.la-banknote-arrow-up { overflow: visible; }
.la-banknote-arrow-up__fx-bill-1 { opacity: 0; }
.la-banknote-arrow-up__bill { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__fx-bill-1, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__fx-bill-1 { animation: la-banknote-arrow-up-travel 1.05s both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__bill, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__bill { animation: la-banknote-arrow-up-thud 1.05s both; }
@keyframes la-banknote-arrow-up-travel {
  0%, 22% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  60% { opacity: 1; transform: translateY(-20px); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: none; }
}
@keyframes la-banknote-arrow-up-thud {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateY(-.8px) scale(.99, 1.05); animation-timing-function: ease-in-out; }
  40% { transform: translateY(.3px) scale(1.02, .96); animation-timing-function: ease-in-out; }
  50% { transform: scale(.995, 1.01); animation-timing-function: ease-in-out; }
  60%, 100% { transform: none; }
}
.la-banknote-arrow-up__arrow { transform-box: view-box; transform-origin: 19px 22px; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__arrow, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__arrow { animation: la-banknote-arrow-up-launch 1.05s both; }
@keyframes la-banknote-arrow-up-launch {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: scale(1.22, .72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { transform: translateY(-2px) scale(.86, 1.14); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: scale(1.12, .86); animation-timing-function: ease-in-out; }
  64% { transform: translateY(-.4px) scale(.98, 1.02); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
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
        <mask id={`${uid}-stack`} maskUnits="userSpaceOnUse" x="-14" y="-26" width="52" height="64">
          <rect x="-14" y="-26" width="52" height="64" fill="white" />
          <rect x=".6" y="4.6" width="22.8" height="14.8" rx="3.2" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-stack)`}>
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
