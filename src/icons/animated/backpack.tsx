import type { SVGProps } from 'react'

export interface BackpackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grabbed by the loop: the heavy pack sags and stretches as it is hoisted, dangles and swings from its
// top loop with the front pocket sloshing a beat behind, then it is set down with a thump that squashes
// it and kicks up two puffs of dust.
const css = `
.la-backpack .la-backpack__thump { transform-box: view-box; transform-origin: 12px 22px; }
.la-backpack .la-backpack__swing { transform-box: view-box; transform-origin: 12px 2px; }
.la-backpack .la-backpack__pocket { transform-box: view-box; transform-origin: 12px 22px; }
.la-backpack .la-backpack__fx-dust-l, .la-backpack .la-backpack__fx-dust-r { opacity: 0; }
.la-backpack:hover .la-backpack__thump, .la-backpack.la-on .la-backpack__thump { animation: la-backpack-thump 1.15s both; }
.la-backpack:hover .la-backpack__swing, .la-backpack.la-on .la-backpack__swing { animation: la-backpack-swing 1.15s both; }
.la-backpack:hover .la-backpack__pocket, .la-backpack.la-on .la-backpack__pocket { animation: la-backpack-slosh 1.15s both; }
.la-backpack:hover .la-backpack__fx-dust-l, .la-backpack.la-on .la-backpack__fx-dust-l { animation: la-backpack-dust-l 1.15s ease-out both; }
.la-backpack:hover .la-backpack__fx-dust-r, .la-backpack.la-on .la-backpack__fx-dust-r { animation: la-backpack-dust-r 1.15s ease-out both; }
@keyframes la-backpack-swing {
  0% { transform: none; animation-timing-function: ease-in; }
  13% { transform: scaleY(1.04); animation-timing-function: ease-in-out; }
  26% { transform: rotate(-7deg) scaleY(1.02); animation-timing-function: ease-in-out; }
  41% { transform: rotate(6deg); animation-timing-function: ease-in-out; }
  55% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  66% { transform: rotate(2deg); animation-timing-function: ease-in-out; }
  75%, 100% { transform: none; }
}
@keyframes la-backpack-slosh {
  0%, 16% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  45% { transform: rotate(-4deg); animation-timing-function: ease-in-out; }
  59% { transform: rotate(3deg); animation-timing-function: ease-in-out; }
  70% { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  79%, 100% { transform: none; }
}
@keyframes la-backpack-thump {
  0%, 74% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79% { transform: scale(1.05, .93); animation-timing-function: ease-in-out; }
  87% { transform: scale(.98, 1.02); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-backpack-dust-l {
  0%, 77% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  80% { opacity: 1; }
  88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(-.8px, -.6px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-backpack-dust-r {
  0%, 77% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  80% { opacity: 1; }
  88% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translate(.8px, -.6px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-backpack .la-backpack__thump, .la-backpack .la-backpack__swing, .la-backpack .la-backpack__pocket, .la-backpack .la-backpack__fx-dust-l, .la-backpack .la-backpack__fx-dust-r { animation: none !important; } }
`

export function BackpackIcon({ size = 24, animate, className, ...props }: BackpackIconProps) {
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
      className={`la-backpack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-backpack__thump">
        <g className="la-backpack__swing">
          <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
          <path d="M8 10h8" />
          <g className="la-backpack__pocket">
            <path d="M8 18h8" />
            <path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" />
          </g>
          <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
        </g>
      </g>
      <path className="la-backpack__fx-dust-l" pathLength={1} strokeWidth={1.5} d="M1.8 21c-.6-.3-.9-.8-.9-1.4" />
      <path className="la-backpack__fx-dust-r" pathLength={1} strokeWidth={1.5} d="M22.2 21c.6-.3.9-.8.9-1.4" />
    </svg>
  )
}

export default BackpackIcon
