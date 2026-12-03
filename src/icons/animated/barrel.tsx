import type { SVGProps } from 'react'

export interface BarrelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heavy barrel: it is heaved up onto its right rim, slowly, and teeters there; then it is let go, crashes
// back down past upright onto its other rim and lands flat with a thud that squashes it, and the loose hoops jump.
const css = `
.la-barrel__barrel { transform-box: view-box; transform-origin: 12px 22px; }
.la-barrel__hoop-t, .la-barrel__hoop-b { transform-box: fill-box; transform-origin: center; }
.la-barrel:hover .la-barrel__barrel, .la-barrel.la-on .la-barrel__barrel { animation: la-barrel-heave 1.15s both; }
.la-barrel:hover .la-barrel__hoop-t, .la-barrel.la-on .la-barrel__hoop-t { animation: la-barrel-hoop 1.15s both; }
.la-barrel:hover .la-barrel__hoop-b, .la-barrel.la-on .la-barrel__hoop-b { animation: la-barrel-hoop 1.15s .04s both; }
@keyframes la-barrel-heave {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  26% { transform: translate(0.11px, -1.04px) rotate(12deg); animation-timing-function: ease-in-out; }
  33% { transform: translate(0.14px, -1.17px) rotate(13.5deg); animation-timing-function: ease-in-out; }
  39% { transform: translate(0.10px, -1.00px) rotate(11.5deg); animation-timing-function: cubic-bezier(.55, 0, 1, .5); }
  48% { transform: translate(-0.01px, -0.35px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: scale(1.05, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { transform: scale(.97, 1.04); animation-timing-function: ease-in-out; }
  69% { transform: translate(0.00px, -0.17px) rotate(2deg); animation-timing-function: ease-in-out; }
  78% { transform: scale(1.015, .985); animation-timing-function: ease-in-out; }
  88% { transform: translate(-0.00px, -0.05px) rotate(-0.6deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-barrel-hoop {
  0%, 51% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translateY(1.3px) rotate(-6deg); animation-timing-function: ease-out; }
  64% { transform: translateY(-.9px) rotate(4deg); animation-timing-function: ease-in-out; }
  72% { transform: translateY(.4px) rotate(-2deg); animation-timing-function: ease-in-out; }
  82% { transform: translateY(-.1px); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-barrel .la-barrel__barrel, .la-barrel .la-barrel__hoop-t, .la-barrel .la-barrel__hoop-b { animation: none !important; } }
`

export function BarrelIcon({ size = 24, animate, className, ...props }: BarrelIconProps) {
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
      className={`la-barrel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-barrel__barrel">
        <path d="M10.5 2a34.5 34.5 0 0 0 0 20" />
        <path d="M13.5 2a34.5 34.5 0 0 1 0 20" />
        <path className="la-barrel__hoop-b" d="M4.67 17h14.67" />
        <path className="la-barrel__hoop-t" d="M4.67 7h14.67" />
        <path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06 19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" />
      </g>
    </svg>
  )
}

export default BarrelIcon
