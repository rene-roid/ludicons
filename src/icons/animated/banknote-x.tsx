import type { SVGProps } from 'react'

export interface BanknoteXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment declined: the flick that tosses the bill (as banknote) knocks the X off, and once the bill has
// landed the X is stamped back on from above with a twist; the bill jolts under the stamp.
const css = `
.la-banknote-x { overflow: visible; }
.la-banknote-x__jolt { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-x__bill { transform-box: view-box; transform-origin: 12px 12px; }
.la-banknote-x__x { transform-box: fill-box; transform-origin: center; }
.la-banknote-x:hover .la-banknote-x__jolt, .la-banknote-x.la-on .la-banknote-x__jolt { animation: la-banknote-x-jolt 1.25s ease-in-out both; }
.la-banknote-x:hover .la-banknote-x__bill, .la-banknote-x.la-on .la-banknote-x__bill { animation: la-banknote-x-flutter .95s both; }
.la-banknote-x:hover .la-banknote-x__x, .la-banknote-x.la-on .la-banknote-x__x { animation: la-banknote-x-stamp 1.25s both; }
@keyframes la-banknote-x-flutter {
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
@keyframes la-banknote-x-stamp {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  10% { transform: scale(1.5) rotate(-14deg); opacity: 0; }
  10.1%, 62% { transform: scale(2.3) rotate(-25deg); opacity: 0; animation-timing-function: cubic-bezier(.55, 0, 1, .45); }
  66% { opacity: 1; }
  72% { transform: scale(.82); animation-timing-function: ease-out; }
  81% { transform: scale(1.12) rotate(5deg); animation-timing-function: ease-in-out; }
  90% { transform: scale(.96) rotate(-1deg); animation-timing-function: ease-in-out; }
  100% { transform: none; opacity: 1; }
}
@keyframes la-banknote-x-jolt {
  0%, 71% { transform: none; }
  75% { transform: scale(1.03, .92); }
  84% { transform: scale(.99, 1.03); }
  92% { transform: scale(1.005, .99); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-x .la-banknote-x__jolt, .la-banknote-x .la-banknote-x__bill, .la-banknote-x .la-banknote-x__x { animation: none !important; } }
`

export function BanknoteXIcon({ size = 24, animate, className, ...props }: BanknoteXIconProps) {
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
      className={`la-banknote-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-banknote-x__jolt">
        <g className="la-banknote-x__bill">
          <path d="M13 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5" />
          <path d="M18 12h.01" />
          <path d="M6 12h.01" />
          <circle cx="12" cy="12" r="2" />
          <g className="la-banknote-x__x">
            <path d="m17 17 5 5" />
            <path d="m22 17-5 5" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BanknoteXIcon
