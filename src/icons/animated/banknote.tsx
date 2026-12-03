import type { SVGProps } from 'react'

export interface BanknoteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tossed bill: it is flicked up into the air, then rocks down side to side like a falling leaf, each glide
// tipping its leading edge low, and lands flat with a little skid.
const css = `
.la-banknote__bill { transform-box: view-box; transform-origin: 12px 12px; }
.la-banknote:hover .la-banknote__bill, .la-banknote.la-on .la-banknote__bill { animation: la-banknote-flutter 1.05s both; }
@keyframes la-banknote-flutter {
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
@media (prefers-reduced-motion: reduce) { .la-banknote .la-banknote__bill { animation: none !important; } }
`

export function BanknoteIcon({ size = 24, animate, className, ...props }: BanknoteIconProps) {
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
      className={`la-banknote${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-banknote__bill">
        <rect width="20" height="12" x="2" y="6" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path d="M6 12h.01M18 12h.01" />
      </g>
    </svg>
  )
}

export default BanknoteIcon
