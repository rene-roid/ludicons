import type { SVGProps } from 'react'

export interface BanknoteArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Money going out: the bill is flicked up and rocks down like a falling leaf (as banknote), and once it has
// landed the arrow crouches and shoots up, stretching, then drops back and squashes into place.
const css = `
.la-banknote-arrow-up__bill { transform-box: view-box; transform-origin: 12px 12px; }
.la-banknote-arrow-up__arrow { transform-box: view-box; transform-origin: 19px 22px; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__bill, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__bill { animation: la-banknote-arrow-up-flutter .95s both; }
.la-banknote-arrow-up:hover .la-banknote-arrow-up__arrow, .la-banknote-arrow-up.la-on .la-banknote-arrow-up__arrow { animation: la-banknote-arrow-up-launch 1.25s both; }
@keyframes la-banknote-arrow-up-flutter {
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
@keyframes la-banknote-arrow-up-launch {
  0%, 62% { transform: none; animation-timing-function: ease-in-out; }
  70% { transform: scale(1.14, .78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78% { transform: translateY(-1.6px) scale(.9, 1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86% { transform: scale(1.1, .86); animation-timing-function: ease-in-out; }
  93% { transform: translateY(-.3px) scale(.98, 1.02); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-arrow-up .la-banknote-arrow-up__bill, .la-banknote-arrow-up .la-banknote-arrow-up__arrow { animation: none !important; } }
`

export function BanknoteArrowUpIcon({ size = 24, animate, className, ...props }: BanknoteArrowUpIconProps) {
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
