import type { SVGProps } from 'react'

export interface BanknoteCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment approved: the flick that tosses the bill (as banknote) wipes the tick off, and once the bill has
// landed the tick is drawn back on, short stroke first, and pops.
const css = `
.la-banknote-check__bill { transform-box: view-box; transform-origin: 12px 12px; }
.la-banknote-check__check { transform-box: fill-box; transform-origin: center; }
.la-banknote-check:hover .la-banknote-check__bill, .la-banknote-check.la-on .la-banknote-check__bill { animation: la-banknote-check-flutter .95s both; }
.la-banknote-check:hover .la-banknote-check__check, .la-banknote-check.la-on .la-banknote-check__check { animation: la-banknote-check-tick 1.25s both; }
@keyframes la-banknote-check-flutter {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translateY(1px) rotate(-4deg) scale(1.02, .95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translateY(-3.4px) rotate(9deg) scale(.86); animation-timing-function: ease-in-out; }
  41% { transform: translate(-1.3px, -2px) rotate(-12deg) scale(.86); animation-timing-function: ease-in-out; }
  58% { transform: translate(1.3px, -.8px) rotate(11deg) scale(.9); animation-timing-function: ease-in-out; }
  73% { transform: translate(-.6px, .2px) rotate(-5deg) scale(.96); animation-timing-function: ease-in; }
  82% { transform: translate(.4px, .3px) scale(1.01, .97); animation-timing-function: ease-out; }
  91% { transform: translateX(-.15px) rotate(-.6deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-banknote-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  14%, 62% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; transform: none; animation-timing-function: ease-out; }
  76% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(1.3) rotate(-6deg); animation-timing-function: ease-in-out; }
  92% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: scale(.94); animation-timing-function: ease-in-out; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-check .la-banknote-check__bill, .la-banknote-check .la-banknote-check__check { animation: none !important; } }
`

export function BanknoteCheckIcon({ size = 24, animate, className, ...props }: BanknoteCheckIconProps) {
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
