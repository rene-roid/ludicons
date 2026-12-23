import type { SVGProps } from 'react'

export interface IceCreamConeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tossed and caught: the cone flips its scoop up into the air, where it turns a somersault, and catches it with a
// splat; the ice cream runs down the sides in drips, a drop falls, and the drips are licked back up. The toss
// leaves the frame.
const css = `
.la-ice-cream-cone { overflow: visible; }
.la-ice-cream-cone .la-ice-cream-cone__scoop { transform-box: view-box; transform-origin: 12px 7px; }
.la-ice-cream-cone .la-ice-cream-cone__fx-drip-a { opacity: 0; }
.la-ice-cream-cone .la-ice-cream-cone__fx-drip-b { opacity: 0; }
.la-ice-cream-cone .la-ice-cream-cone__fx-drop { opacity: 0; }
.la-ice-cream-cone:hover .la-ice-cream-cone__cone, .la-ice-cream-cone.la-on .la-ice-cream-cone__cone { animation: la-ice-cream-cone-cone 1.2s both; }
.la-ice-cream-cone:hover .la-ice-cream-cone__scoop, .la-ice-cream-cone.la-on .la-ice-cream-cone__scoop { animation: la-ice-cream-cone-scoop 1.2s both; }
.la-ice-cream-cone:hover .la-ice-cream-cone__fx-drip-a, .la-ice-cream-cone.la-on .la-ice-cream-cone__fx-drip-a { animation: la-ice-cream-cone-drip-a 1.2s both; }
.la-ice-cream-cone:hover .la-ice-cream-cone__fx-drip-b, .la-ice-cream-cone.la-on .la-ice-cream-cone__fx-drip-b { animation: la-ice-cream-cone-drip-b 1.2s both; }
.la-ice-cream-cone:hover .la-ice-cream-cone__fx-drop, .la-ice-cream-cone.la-on .la-ice-cream-cone__fx-drop { animation: la-ice-cream-cone-drop 1.2s both; }
@keyframes la-ice-cream-cone-cone {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: translateY(0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-ice-cream-cone-scoop {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: translateY(0.9px); animation-timing-function: cubic-bezier(.2, .7, .5, 1); }
  28% { transform: translateY(-7px) rotate(190deg); animation-timing-function: cubic-bezier(.5, 0, .8, .4); }
  48% { transform: rotate(360deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { transform: translateY(.9px) rotate(360deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  64.1%, 100% { transform: none; }
}
@keyframes la-ice-cream-cone-drip-a {
  0% { opacity: 0; stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: .01 30; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  70% { opacity: 1; stroke-dasharray: 3.4 30; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 3.4 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; stroke-dasharray: .01 30; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: .01 30; }
}
@keyframes la-ice-cream-cone-drip-b {
  0% { opacity: 0; stroke-dasharray: .01 30; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: .01 30; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  72% { opacity: 1; stroke-dasharray: 6 30; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-dasharray: 6 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; stroke-dasharray: .01 30; animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; stroke-dasharray: .01 30; }
}
@keyframes la-ice-cream-cone-drop {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  86% { opacity: 1; transform: translateY(5px); animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; transform: translateY(5px); }
}
@media (prefers-reduced-motion: reduce) { .la-ice-cream-cone .la-ice-cream-cone__cone, .la-ice-cream-cone .la-ice-cream-cone__scoop, .la-ice-cream-cone .la-ice-cream-cone__fx-drip-a, .la-ice-cream-cone .la-ice-cream-cone__fx-drip-b, .la-ice-cream-cone .la-ice-cream-cone__fx-drop { animation: none !important; } }
`

export function IceCreamConeIcon({ size = 24, animate, className, ...props }: IceCreamConeIconProps) {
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
      className={`la-ice-cream-cone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-ice-cream-cone__fx-drip-a" d="M6 10.5v8" />
      <path className="la-ice-cream-cone__fx-drip-b" d="M18 10.5v8" />
      <circle className="la-ice-cream-cone__fx-drop" cx="18" cy="17" r="1.5" fill="currentColor" stroke="none" />
      <path className="la-ice-cream-cone__cone" d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" />
      <g className="la-ice-cream-cone__scoop">
        <path d="M17 7A5 5 0 0 0 7 7" />
        <path d="M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" />
      </g>
    </svg>
  )
}

export default IceCreamConeIcon
