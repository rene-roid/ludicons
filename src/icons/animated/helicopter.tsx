import type { SVGProps } from 'react'

export interface HelicopterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Vertical take-off: the rotors spin up, it crouches on its skids and rises straight up out of the frame, and the
// downwash hits the ground and curls away to both sides; it hovers there, then comes down and settles.
const css = `
.la-helicopter { overflow: visible; }
.la-helicopter__rotor, .la-helicopter__tail { transform-box: fill-box; transform-origin: center; }
.la-helicopter__fx-left, .la-helicopter__fx-right { opacity: 0; }
.la-helicopter:hover .la-helicopter__craft, .la-helicopter.la-on .la-helicopter__craft { animation: la-helicopter-lift 1.2s both; }
.la-helicopter:hover .la-helicopter__rotor, .la-helicopter.la-on .la-helicopter__rotor { animation: la-helicopter-rotor 1.2s linear both; }
.la-helicopter:hover .la-helicopter__tail, .la-helicopter.la-on .la-helicopter__tail { animation: la-helicopter-tail 1.2s linear both; }
.la-helicopter:hover .la-helicopter__fx-left, .la-helicopter.la-on .la-helicopter__fx-left { animation: la-helicopter-dust 1.2s both; }
.la-helicopter:hover .la-helicopter__fx-right, .la-helicopter.la-on .la-helicopter__fx-right { animation: la-helicopter-dust 1.2s both; }
@keyframes la-helicopter-lift {
0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
20% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
42%, 58% { transform: translateY(-5.5px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
85%, 100% { transform: none; }
}
@keyframes la-helicopter-rotor {
0% { transform: scaleX(1); }
6% { transform: scaleX(0.35); }
12% { transform: scaleX(1); }
17% { transform: scaleX(0.3); }
22% { transform: scaleX(1); }
27% { transform: scaleX(0.3); }
32% { transform: scaleX(1); }
37% { transform: scaleX(0.3); }
42% { transform: scaleX(1); }
47% { transform: scaleX(0.3); }
52% { transform: scaleX(1); }
57% { transform: scaleX(0.3); }
62% { transform: scaleX(1); }
67% { transform: scaleX(0.3); }
72% { transform: scaleX(1); }
78% { transform: scaleX(0.35); }
85% { transform: scaleX(1); }
100% { transform: scaleX(1); }
}
@keyframes la-helicopter-tail {
0% { transform: scaleY(1); }
6% { transform: scaleY(0.35); }
12% { transform: scaleY(1); }
17% { transform: scaleY(0.3); }
22% { transform: scaleY(1); }
27% { transform: scaleY(0.3); }
32% { transform: scaleY(1); }
37% { transform: scaleY(0.3); }
42% { transform: scaleY(1); }
47% { transform: scaleY(0.3); }
52% { transform: scaleY(1); }
57% { transform: scaleY(0.3); }
62% { transform: scaleY(1); }
67% { transform: scaleY(0.3); }
72% { transform: scaleY(1); }
78% { transform: scaleY(0.35); }
85% { transform: scaleY(1); }
100% { transform: scaleY(1); }
}
@keyframes la-helicopter-dust {
0%, 33.9% { stroke-dasharray: 0 2; stroke-dashoffset: 0; opacity: 0; }
34% { stroke-dasharray: .12 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: ease-out; }
47% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: ease-in; }
61% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 1; }
61.1%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.95; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-helicopter .la-helicopter__craft, .la-helicopter .la-helicopter__rotor, .la-helicopter .la-helicopter__tail, .la-helicopter .la-helicopter__fx-left, .la-helicopter .la-helicopter__fx-right { animation: none !important; } }
`

export function HelicopterIcon({ size = 24, animate, className, ...props }: HelicopterIconProps) {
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
      className={`la-helicopter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-helicopter__craft">
        <path d="M11 17v4" />
        <path d="M14 3v8a2 2 0 0 0 2 2h5.865" />
        <path d="M17 17v4" />
        <path d="M18 17a4 4 0 0 0 4-4 8 6 0 0 0-8-6 6 5 0 0 0-6 5v3a2 2 0 0 0 2 2z" />
        <path className="la-helicopter__tail" d="M2 10v5" />
        <path className="la-helicopter__rotor" d="M6 3h16" />
        <path d="M7 21h14" />
        <path d="M8 13H2" />
      </g>
      <path className="la-helicopter__fx-left" pathLength={1} d="M10.5 22.4H5.2a2 2 0 1 1 1.9-2.6" />
      <path className="la-helicopter__fx-right" pathLength={1} d="M17.5 22.4h4a2 2 0 1 0-1.9-2.6" />
    </svg>
  )
}

export default HelicopterIcon
