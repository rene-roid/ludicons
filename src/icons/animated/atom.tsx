import type { SVGProps } from 'react'

export interface AtomIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Charged up: the nucleus crouches and flares, and an electron lights up on each orbit and races round
// it (the two in opposite directions) while the whole atom winds back and swings a quarter turn like a
// gyroscope, breathing in a little mid-swing so the orbit tips stay inside the frame. It overshoots,
// rocks back and settles on an image identical to the start.
const css = `
.la-atom .la-atom__shell { transform-box: view-box; transform-origin: 12px 12px; }
.la-atom .la-atom__nucleus { transform-box: fill-box; transform-origin: center; }
.la-atom .la-atom__fx-electron-a, .la-atom .la-atom__fx-electron-b { opacity: 0; }
.la-atom:hover .la-atom__shell, .la-atom.la-on .la-atom__shell { animation: la-atom-swing 1.4s both; }
.la-atom:hover .la-atom__nucleus, .la-atom.la-on .la-atom__nucleus { animation: la-atom-charge 1.4s both; }
.la-atom:hover .la-atom__fx-electron-a, .la-atom.la-on .la-atom__fx-electron-a { animation: la-atom-electron-a 1.4s both; }
.la-atom:hover .la-atom__fx-electron-b, .la-atom.la-on .la-atom__fx-electron-b { animation: la-atom-electron-b 1.4s both; }
@keyframes la-atom-swing {
  0% { transform: rotate(0deg) scale(1); animation-timing-function: ease-in-out; }
  18% { transform: rotate(-15deg) scale(.97); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31% { transform: rotate(14deg) scale(.88); animation-timing-function: linear; }
  47% { transform: rotate(78deg) scale(.88); animation-timing-function: cubic-bezier(.2, .6, .4, 1); }
  58% { transform: rotate(100deg) scale(1.02); animation-timing-function: ease-in-out; }
  70% { transform: rotate(85deg) scale(1); animation-timing-function: ease-in-out; }
  80% { transform: rotate(93deg) scale(1); animation-timing-function: ease-in-out; }
  89% { transform: rotate(90deg) scale(1); animation-timing-function: steps(1, end); }
  90%, 100% { transform: none; }
}
@keyframes la-atom-charge {
  0% { transform: none; animation-timing-function: ease-in; }
  16% { transform: scale(.45); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: scale(1.55); animation-timing-function: ease-in-out; }
  36% { transform: scale(.95); animation-timing-function: ease-in-out; }
  48% { transform: scale(1.3); animation-timing-function: ease-in-out; }
  60% { transform: scale(.92); animation-timing-function: ease-in-out; }
  72% { transform: scale(1.1); animation-timing-function: ease-in-out; }
  84%, 100% { transform: none; }
}
@keyframes la-atom-electron-a {
  0%, 14% { opacity: 0; stroke-dasharray: 0 1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  20% { opacity: 1; }
  74% { opacity: 1; }
  82%, 100% { opacity: 0; stroke-dasharray: 0 1; stroke-dashoffset: -1.5; }
}
@keyframes la-atom-electron-b {
  0%, 14% { opacity: 0; stroke-dasharray: 0 1; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  20% { opacity: 1; }
  74% { opacity: 1; }
  82%, 100% { opacity: 0; stroke-dasharray: 0 1; stroke-dashoffset: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-atom .la-atom__shell, .la-atom .la-atom__nucleus, .la-atom .la-atom__fx-electron-a, .la-atom .la-atom__fx-electron-b { animation: none !important; } }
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
        <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" />
        <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />
        <path className="la-atom__fx-electron-a" pathLength={1} strokeWidth={4.2} d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5" />
        <path className="la-atom__fx-electron-b" pathLength={1} strokeWidth={4.2} d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5" />
      </g>
    </svg>
  )
}

export default AtomIcon
