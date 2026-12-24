import type { SVGProps } from 'react'

export interface BoneFractureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The break: the two halves are set together until the bone is whole and the crack lines go back into it; then it
// cracks along the same line, the halves part and the lines shoot out. The halves are 180° copies of each other
// about 12,12, so moving each 1.35px along the bone makes the jagged ends meet.
const css = `
.la-bone-fracture:hover .la-bone-fracture__upper, .la-bone-fracture.la-on .la-bone-fracture__upper { animation: la-bone-fracture-upper 0.85s both; }
.la-bone-fracture:hover .la-bone-fracture__lower, .la-bone-fracture.la-on .la-bone-fracture__lower { animation: la-bone-fracture-lower 0.85s both; }
.la-bone-fracture:hover .la-bone-fracture__tick, .la-bone-fracture.la-on .la-bone-fracture__tick { animation: la-bone-fracture-tick 0.85s both; }
@keyframes la-bone-fracture-upper {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  30.59%, 49.41% { transform: translate(-1.35px, 1.35px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  77.65%, 100% { transform: none; }
}
@keyframes la-bone-fracture-lower {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  30.59%, 49.41% { transform: translate(1.35px, -1.35px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  77.65%, 100% { transform: none; }
}
@keyframes la-bone-fracture-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  23.53%, 51.76% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.71%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-bone-fracture .la-bone-fracture__upper, .la-bone-fracture .la-bone-fracture__lower, .la-bone-fracture .la-bone-fracture__tick { animation: none !important; } }
`

export function BoneFractureIcon({ size = 24, animate, className, ...props }: BoneFractureIconProps) {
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
      className={`la-bone-fracture${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bone-fracture__upper" d="M14 4.5a1 1 0 0 1 5 0 .5.5 0 0 0 .5.5 1 1 0 0 1 0 5c-.81 0-1.8-.7-2.5 0l-1.958 1.957a.15.15 0 0 1-.252-.072l-.493-2.07a.15.15 0 0 0-.111-.112l-2.072-.494a.15.15 0 0 1-.072-.252L14 7c.7-.7 0-1.69 0-2.5" />
      <path className="la-bone-fracture__tick" pathLength={1} d="m16 20-1-2" />
      <path className="la-bone-fracture__tick" pathLength={1} d="m20 16-2-1" />
      <path className="la-bone-fracture__tick" pathLength={1} d="m4 8 2 1" />
      <path className="la-bone-fracture__tick" pathLength={1} d="m8 4 1 2" />
      <path className="la-bone-fracture__lower" d="M9.698 14.19a.15.15 0 0 0 .112.112l2.074.489a.15.15 0 0 1 .072.252L10 17c-.7.7 0 1.69 0 2.5a1 1 0 0 1-5 0 .495.495 0 0 0-.5-.5 1 1 0 0 1 0-5c.81 0 1.8.7 2.5 0l1.956-1.957a.15.15 0 0 1 .252.072z" />
    </svg>
  )
}

export default BoneFractureIcon
