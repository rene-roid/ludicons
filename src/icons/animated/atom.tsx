import type { SVGProps } from 'react'

export interface AtomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charged up: the nucleus crouches and then flares, an electron lights up on each orbit and races
// round it while the two orbits whirl a full turn in opposite directions (shrinking a little so their
// tips never reach the frame edge), overshoot, rock back and settle.
const css = `
.la-atom .la-atom__shell { transform-box: view-box; transform-origin: 12px 12px; }
.la-atom .la-atom__orbit-a, .la-atom .la-atom__orbit-b { transform-box: view-box; transform-origin: 12px 12px; }
.la-atom .la-atom__nucleus { transform-box: fill-box; transform-origin: center; }
.la-atom .la-atom__fx-electron { opacity: 0; }
.la-atom:hover .la-atom__shell, .la-atom.la-on .la-atom__shell { animation: la-atom-shell 1.1s both; }
.la-atom:hover .la-atom__orbit-a, .la-atom.la-on .la-atom__orbit-a { animation: la-atom-spin-a 1.1s both; }
.la-atom:hover .la-atom__orbit-b, .la-atom.la-on .la-atom__orbit-b { animation: la-atom-spin-b 1.1s both; }
.la-atom:hover .la-atom__nucleus, .la-atom.la-on .la-atom__nucleus { animation: la-atom-charge 1.1s both; }
.la-atom:hover .la-atom__fx-electron, .la-atom.la-on .la-atom__fx-electron { animation: la-atom-electron 1.1s linear both; }
@keyframes la-atom-shell {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: scale(.96); animation-timing-function: ease-out; }
  24%, 50% { transform: scale(.84); animation-timing-function: ease-in-out; }
  61% { transform: scale(1.03); animation-timing-function: ease-in-out; }
  71% { transform: scale(.99); animation-timing-function: ease-in-out; }
  80%, 100% { transform: none; }
}
@keyframes la-atom-spin-a {
  0% { transform: rotate(0deg); animation-timing-function: ease-in-out; }
  16% { transform: rotate(-18deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58% { transform: rotate(372deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(354deg); animation-timing-function: ease-in-out; }
  78% { transform: rotate(363deg); animation-timing-function: ease-in-out; }
  86% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  87%, 100% { transform: none; }
}
@keyframes la-atom-spin-b {
  0% { transform: rotate(0deg); animation-timing-function: ease-in-out; }
  16% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58% { transform: rotate(-372deg); animation-timing-function: ease-in-out; }
  68% { transform: rotate(-354deg); animation-timing-function: ease-in-out; }
  78% { transform: rotate(-363deg); animation-timing-function: ease-in-out; }
  86% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  87%, 100% { transform: none; }
}
@keyframes la-atom-charge {
  0% { transform: none; animation-timing-function: ease-in; }
  16% { transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: scale(1.55); animation-timing-function: ease-in-out; }
  36% { transform: scale(.9); animation-timing-function: ease-in-out; }
  48% { transform: scale(1.25); animation-timing-function: ease-in-out; }
  62% { transform: scale(.92); animation-timing-function: ease-in-out; }
  74%, 100% { transform: none; }
}
@keyframes la-atom-electron {
  0%, 18% { opacity: 0; stroke-dasharray: 0 1; stroke-dashoffset: 0; }
  24% { opacity: 1; }
  56% { opacity: 1; }
  66%, 100% { opacity: 0; stroke-dasharray: 0 1; stroke-dashoffset: -1.6; }
}
@media (prefers-reduced-motion: reduce) { .la-atom .la-atom__shell, .la-atom .la-atom__orbit-a, .la-atom .la-atom__orbit-b, .la-atom .la-atom__nucleus, .la-atom .la-atom__fx-electron { animation: none !important; } }
`

export function AtomIcon({ size = 24, animate, className, ...props }: AtomIconProps) {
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
      className={`la-atom${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-atom__nucleus" cx="12" cy="12" r="1" />
      <g className="la-atom__shell">
        <g className="la-atom__orbit-a">
          <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" />
          <path className="la-atom__fx-electron" pathLength={1} strokeWidth={4} d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" />
        </g>
        <g className="la-atom__orbit-b">
          <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />
          <path className="la-atom__fx-electron" pathLength={1} strokeWidth={4} d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />
        </g>
      </g>
    </svg>
  )
}

export default AtomIcon
