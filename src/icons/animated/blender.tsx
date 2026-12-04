import type { SVGProps } from 'react'

export interface BlenderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blending: the button is pressed in, the motor spins up and the jar hums with an even, fine rattle on its planted
// base while the liquid churns in a few slow, steady tilts a beat behind it; at full speed the lid gives two soft
// hops, then the motor winds down over the last part of the play and the liquid sloshes gently level.
// The lid and handle are one Lucide path: while the lid hops, two stand-ins (lid line, handle) take its place.
const css = `
.la-blender { overflow: visible; }
.la-blender .la-blender__jar { transform-box: view-box; transform-origin: 12px 14px; }
.la-blender .la-blender__liquid { transform-box: fill-box; transform-origin: center; }
.la-blender .la-blender__lid { transform-box: view-box; transform-origin: 12px 2px; }
.la-blender .la-blender__button { transform-box: fill-box; transform-origin: center; }
.la-blender .la-blender__fx-lid, .la-blender .la-blender__fx-handle { opacity: 0; }
.la-blender:hover .la-blender__button, .la-blender.la-on .la-blender__button { animation: la-blender-press 1.2s both; }
.la-blender:hover .la-blender__jar, .la-blender.la-on .la-blender__jar { animation: la-blender-rattle 1.2s both; }
.la-blender:hover .la-blender__liquid, .la-blender.la-on .la-blender__liquid { animation: la-blender-churn 1.2s both; }
.la-blender:hover .la-blender__lid, .la-blender.la-on .la-blender__lid { animation: la-blender-hop 1.2s both; }
.la-blender:hover .la-blender__cap, .la-blender.la-on .la-blender__cap { animation: la-blender-hide 1.2s steps(1, end) both; }
.la-blender:hover .la-blender__fx-lid, .la-blender.la-on .la-blender__fx-lid,
.la-blender:hover .la-blender__fx-handle, .la-blender.la-on .la-blender__fx-handle { animation: la-blender-show 1.2s steps(1, end) both; }
@keyframes la-blender-press {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  6%, 10% { transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { transform: scale(1.2); animation-timing-function: ease-in-out; }
  24%, 100% { transform: none; }
}
@keyframes la-blender-rattle {
  0%, 14% { transform: none; animation-timing-function: ease-in-out; }
  19% { transform: rotate(-1.4deg); animation-timing-function: ease-in-out; }
  24% { transform: rotate(2.45deg); animation-timing-function: ease-in-out; }
  29% { transform: rotate(-3.5deg); animation-timing-function: ease-in-out; }
  34% { transform: rotate(3.5deg); animation-timing-function: ease-in-out; }
  39% { transform: rotate(-3.5deg); animation-timing-function: ease-in-out; }
  44% { transform: rotate(3.5deg); animation-timing-function: ease-in-out; }
  49% { transform: rotate(-3.5deg); animation-timing-function: ease-in-out; }
  54% { transform: rotate(3.5deg); animation-timing-function: ease-in-out; }
  60% { transform: rotate(-2.8deg); animation-timing-function: ease-in-out; }
  67% { transform: rotate(1.93deg); animation-timing-function: ease-in-out; }
  75% { transform: rotate(-1.05deg); animation-timing-function: ease-in-out; }
  84% { transform: rotate(0.44deg); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@keyframes la-blender-churn {
  0%, 18% { transform: none; animation-timing-function: ease-in-out; }
  27% { transform: translateY(-.3px) rotate(13.5deg); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-.6px) rotate(-18deg); animation-timing-function: ease-in-out; }
  49% { transform: translateY(-.6px) rotate(18deg); animation-timing-function: ease-in-out; }
  60% { transform: translateY(-.4px) rotate(-15deg); animation-timing-function: ease-in-out; }
  71% { transform: translateY(-.2px) rotate(9deg); animation-timing-function: ease-in-out; }
  82% { transform: rotate(-3.75deg); animation-timing-function: ease-in-out; }
  92% { transform: rotate(1.2deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-blender-hop {
  0%, 33% { transform: none; animation-timing-function: ease-out; }
  38% { transform: translateY(-1.8px) rotate(-4deg); animation-timing-function: ease-in; }
  43% { transform: none; animation-timing-function: ease-out; }
  48% { transform: translateY(-1.1px) rotate(3deg); animation-timing-function: ease-in; }
  53%, 100% { transform: none; }
}
@keyframes la-blender-hide {
  0% { opacity: 1; }
  33% { opacity: 0; }
  53%, 100% { opacity: 1; }
}
@keyframes la-blender-show {
  0% { opacity: 0; }
  33% { opacity: 1; }
  53%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-blender .la-blender__button, .la-blender .la-blender__jar, .la-blender .la-blender__liquid, .la-blender .la-blender__lid, .la-blender .la-blender__cap, .la-blender .la-blender__fx-lid, .la-blender .la-blender__fx-handle { animation: none !important; } }
`

export function BlenderIcon({ size = 24, animate, className, ...props }: BlenderIconProps) {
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
      className={`la-blender${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M8 14a2 2 0 0 0-1.963 1.615l-1.018 5.193A1 1 0 0 0 6 22h12a1 1 0 0 0 .981-1.192l-1.018-5.193A2 2 0 0 0 16 14z" />
      <path className="la-blender__button" d="M12 18h.01" />
      <g className="la-blender__jar">
        <path d="m17 2-1 12" />
        <path d="M8.006 14 7 2" />
        <path className="la-blender__liquid" d="M7.565 8.787A5 5 0 0 0 12 8a5 5 0 0 1 4.56-.75" />
        <path className="la-blender__cap" d="M19 2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5" />
        <path className="la-blender__fx-handle" d="M5 2a2 2 0 0 0-2 2v5a2 2 0 0 0 .688 1.5" />
        <g className="la-blender__lid">
          <path className="la-blender__fx-lid" d="M19 2H5" />
        </g>
      </g>
    </svg>
  )
}

export default BlenderIcon
