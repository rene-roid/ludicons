import type { SVGProps } from 'react'

export interface BoneFractureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snap!: the two halves slide together along the bone until the break closes and the crack lines are drawn back
// into it; the mended bone is bent into a bow, strains, and snaps: the halves jerk apart past their places and
// recoil the other way while the crack lines shoot out from the break. The halves are 180° copies of each other
// about 12,12, so moving each 1.35px toward the centre along the axis makes the jagged ends meet.
const css = `
.la-bone-fracture__upper, .la-bone-fracture__lower { transform-box: view-box; transform-origin: 12px 12px; }
.la-bone-fracture:hover .la-bone-fracture__upper, .la-bone-fracture.la-on .la-bone-fracture__upper { animation: la-bone-fracture-upper 0.9s both; }
.la-bone-fracture:hover .la-bone-fracture__lower, .la-bone-fracture.la-on .la-bone-fracture__lower { animation: la-bone-fracture-lower 0.9s both; }
.la-bone-fracture:hover .la-bone-fracture__tick-br1, .la-bone-fracture.la-on .la-bone-fracture__tick-br1 { animation: la-bone-fracture-tick-br1 0.9s both; }
.la-bone-fracture:hover .la-bone-fracture__tick-br2, .la-bone-fracture.la-on .la-bone-fracture__tick-br2 { animation: la-bone-fracture-tick-br2 0.9s both; }
.la-bone-fracture:hover .la-bone-fracture__tick-tl1, .la-bone-fracture.la-on .la-bone-fracture__tick-tl1 { animation: la-bone-fracture-tick-tl1 0.9s both; }
.la-bone-fracture:hover .la-bone-fracture__tick-tl2, .la-bone-fracture.la-on .la-bone-fracture__tick-tl2 { animation: la-bone-fracture-tick-tl2 0.9s both; }
@keyframes la-bone-fracture-upper {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24.44% { transform: translate(-1.35px, 1.35px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  44.44% { transform: translate(-1.35px, 1.35px) rotate(-22deg); animation-timing-function: ease-in-out; }
  47.22% { transform: translate(-1.35px, 1.35px) rotate(-24deg); animation-timing-function: ease-in-out; }
  50% { transform: translate(-1.35px, 1.35px) rotate(-22.5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.78% { transform: translate(1px, -1px) rotate(7deg); animation-timing-function: ease-in-out; }
  67.78% { transform: translate(-0.3px, 0.3px) rotate(-3deg); animation-timing-function: ease-in-out; }
  77.78% { transform: translate(0.1px, -0.1px) rotate(1.2deg); animation-timing-function: ease-in-out; }
  86.67% { transform: rotate(-0.4deg); animation-timing-function: ease-in-out; }
  94.44%, 100% { transform: none; }
}
@keyframes la-bone-fracture-lower {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24.44% { transform: translate(1.35px, -1.35px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  44.44% { transform: translate(1.35px, -1.35px) rotate(22deg); animation-timing-function: ease-in-out; }
  47.22% { transform: translate(1.35px, -1.35px) rotate(24deg); animation-timing-function: ease-in-out; }
  50% { transform: translate(1.35px, -1.35px) rotate(22.5deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.78% { transform: translate(-1px, 1px) rotate(-7deg); animation-timing-function: ease-in-out; }
  67.78% { transform: translate(0.3px, -0.3px) rotate(3deg); animation-timing-function: ease-in-out; }
  77.78% { transform: translate(-0.1px, 0.1px) rotate(-1.2deg); animation-timing-function: ease-in-out; }
  86.67% { transform: rotate(0.4deg); animation-timing-function: ease-in-out; }
  94.44%, 100% { transform: none; }
}
@keyframes la-bone-fracture-tick-br1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  17.78%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(0.5px, 1px); animation-timing-function: ease-in-out; }
  73.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(-0.12px, -0.25px); animation-timing-function: ease-in-out; }
  84.44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-bone-fracture-tick-br2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  17.78%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(1px, 0.5px); animation-timing-function: ease-in-out; }
  73.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(-0.25px, -0.12px); animation-timing-function: ease-in-out; }
  84.44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-bone-fracture-tick-tl1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  17.78%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(-1px, -0.5px); animation-timing-function: ease-in-out; }
  73.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(0.25px, 0.12px); animation-timing-function: ease-in-out; }
  84.44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@keyframes la-bone-fracture-tick-tl2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; animation-timing-function: ease-in; }
  17.78%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.11% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(-0.5px, -1px); animation-timing-function: ease-in-out; }
  73.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: translate(0.12px, 0.25px); animation-timing-function: ease-in-out; }
  84.44%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bone-fracture .la-bone-fracture__upper, .la-bone-fracture .la-bone-fracture__lower, .la-bone-fracture .la-bone-fracture__tick-br1, .la-bone-fracture .la-bone-fracture__tick-br2, .la-bone-fracture .la-bone-fracture__tick-tl1, .la-bone-fracture .la-bone-fracture__tick-tl2 { animation: none !important; } }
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
      <path className="la-bone-fracture__tick-br1" pathLength={1} d="m16 20-1-2" />
      <path className="la-bone-fracture__tick-br2" pathLength={1} d="m20 16-2-1" />
      <path className="la-bone-fracture__tick-tl1" pathLength={1} d="m4 8 2 1" />
      <path className="la-bone-fracture__tick-tl2" pathLength={1} d="m8 4 1 2" />
      <path className="la-bone-fracture__lower" d="M9.698 14.19a.15.15 0 0 0 .112.112l2.074.489a.15.15 0 0 1 .072.252L10 17c-.7.7 0 1.69 0 2.5a1 1 0 0 1-5 0 .495.495 0 0 0-.5-.5 1 1 0 0 1 0-5c.81 0 1.8.7 2.5 0l1.956-1.957a.15.15 0 0 1 .252.072z" />
    </svg>
  )
}

export default BoneFractureIcon
