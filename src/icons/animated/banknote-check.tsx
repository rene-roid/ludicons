import type { SVGProps } from 'react'

export interface BanknoteCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Freshly minted, like banknote: the press lifts the medallion up off the note, strikes it back down so the note jolts,
// and the dots pop on like ink; then it is passed as genuine: the check pulls its long stroke back to the short leg
// and flicks it out again with a pop.
const css = `
.la-banknote-check .la-banknote-check__note { transform-box: view-box; transform-origin: 12px 18px; }
.la-banknote-check .la-banknote-check__medal, .la-banknote-check .la-banknote-check__dot-l, .la-banknote-check .la-banknote-check__dot-r { transform-box: fill-box; transform-origin: center; }
.la-banknote-check .la-banknote-check__tick { transform-box: fill-box; transform-origin: 30% 70%; }
.la-banknote-check:hover .la-banknote-check__note, .la-banknote-check.la-on .la-banknote-check__note { animation: la-banknote-check-jolt 1.15s both; }
.la-banknote-check:hover .la-banknote-check__medal, .la-banknote-check.la-on .la-banknote-check__medal { animation: la-banknote-check-medal 1.15s both; }
.la-banknote-check:hover .la-banknote-check__dot-l, .la-banknote-check.la-on .la-banknote-check__dot-l { animation: la-banknote-check-ink-l 1.15s both; }
.la-banknote-check:hover .la-banknote-check__dot-r, .la-banknote-check.la-on .la-banknote-check__dot-r { animation: la-banknote-check-ink-r 1.15s both; }
.la-banknote-check:hover .la-banknote-check__check, .la-banknote-check.la-on .la-banknote-check__check { animation: la-banknote-check-check 1.15s both; }
.la-banknote-check:hover .la-banknote-check__tick, .la-banknote-check.la-on .la-banknote-check__tick { animation: la-banknote-check-tick 1.15s both; }
@keyframes la-banknote-check-jolt {
  0%, 38.26% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { transform: translateY(1px); animation-timing-function: ease-out; }
  46.96% { transform: translateY(-.4px); animation-timing-function: ease-in-out; }
  53.04% { transform: translateY(.15px); animation-timing-function: ease-in-out; }
  59.13%, 100% { transform: none; }
}
@keyframes la-banknote-check-medal {
  0% { transform: none; animation-timing-function: ease-in-out; }
  6.09% { transform: translateY(.3px) scale(.9); animation-timing-function: cubic-bezier(.25, .8, .35, 1); }
  26.09% { transform: translateY(-2.5px) scale(1.2); animation-timing-function: ease-in-out; }
  33.04% { transform: translateY(-2.8px) scale(1.22); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  38.26% { transform: translateY(.4px) scale(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.22% { transform: translateY(-.2px) scale(1.08); animation-timing-function: ease-in-out; }
  52.17% { transform: scale(.97); animation-timing-function: ease-in-out; }
  59.13%, 100% { transform: none; }
}
@keyframes la-banknote-check-ink-l {
  0%, 7.83% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  20%, 43.48% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.57% { transform: scale(2.3); animation-timing-function: ease-in-out; }
  55.65% { transform: scale(.8); animation-timing-function: ease-in-out; }
  60.87% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  66.09%, 100% { transform: none; }
}
@keyframes la-banknote-check-ink-r {
  0%, 10.43% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  22.61%, 52.17% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.26% { transform: scale(2.3); animation-timing-function: ease-in-out; }
  64.35% { transform: scale(.8); animation-timing-function: ease-in-out; }
  69.57% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  74.78%, 100% { transform: none; }
}
@keyframes la-banknote-check-check {
  0%, 60.87% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  69.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .7; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  77.39%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-banknote-check-tick {
  0%, 60.87% { transform: none; animation-timing-function: ease-in-out; }
  69.57% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.13% { transform: scale(1.3) rotate(-10deg); animation-timing-function: ease-in-out; }
  88.7% { transform: scale(.95); animation-timing-function: ease-in-out; }
  96.52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-banknote-check .la-banknote-check__note, .la-banknote-check .la-banknote-check__medal, .la-banknote-check .la-banknote-check__dot-l, .la-banknote-check .la-banknote-check__dot-r, .la-banknote-check .la-banknote-check__check, .la-banknote-check .la-banknote-check__tick { animation: none !important; } }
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
      <g className="la-banknote-check__note">
        <path d="M11.748 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4.875" />
        <path className="la-banknote-check__dot-r" d="M18 12h.01" />
        <path className="la-banknote-check__dot-l" d="M6 12h.01" />
        <circle className="la-banknote-check__medal" cx="12" cy="12" r="2" />
        <g className="la-banknote-check__tick">
          <path className="la-banknote-check__check" pathLength={1} d="m16 19 2 2 4-4" />
        </g>
      </g>
    </svg>
  )
}

export default BanknoteCheckIcon
