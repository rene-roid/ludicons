import type { SVGProps } from 'react'

export interface BaconIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In the pan: the strip sizzles, trembling while grease spits off it, then it crouches and is flipped,
// turning a full somersault over its long side (squeezed across that axis, through edge-on and upside
// down), lands with a squash that spits one last drop, and lies flat.
const css = `
.la-bacon .la-bacon__pan, .la-bacon .la-bacon__flip { transform-box: view-box; transform-origin: 12px 12px; }
.la-bacon .la-bacon__fx-spit-1, .la-bacon .la-bacon__fx-spit-2, .la-bacon .la-bacon__fx-spit-3 { opacity: 0; }
.la-bacon:hover .la-bacon__pan, .la-bacon.la-on .la-bacon__pan { animation: la-bacon-sizzle 1.1s both; }
.la-bacon:hover .la-bacon__flip, .la-bacon.la-on .la-bacon__flip { animation: la-bacon-flip 1.1s both; }
.la-bacon:hover .la-bacon__fx-spit-1, .la-bacon.la-on .la-bacon__fx-spit-1 { animation: la-bacon-spit-1 1.1s both; }
.la-bacon:hover .la-bacon__fx-spit-2, .la-bacon.la-on .la-bacon__fx-spit-2 { animation: la-bacon-spit-2 1.1s both; }
.la-bacon:hover .la-bacon__fx-spit-3, .la-bacon.la-on .la-bacon__fx-spit-3 { animation: la-bacon-spit-3 1.1s both; }
@keyframes la-bacon-sizzle {
  0% { transform: none; animation-timing-function: linear; }
  4% { transform: translate(.3px, -.2px) rotate(1deg); animation-timing-function: linear; }
  8% { transform: translate(-.3px, .2px) rotate(-1deg); animation-timing-function: linear; }
  12% { transform: translate(.25px, .15px) rotate(.8deg); animation-timing-function: linear; }
  16% { transform: translate(-.25px, -.15px) rotate(-.8deg); animation-timing-function: linear; }
  20% { transform: translate(.2px, 0) rotate(.6deg); animation-timing-function: linear; }
  24% { transform: translate(-.2px, 0) rotate(-.6deg); animation-timing-function: linear; }
  28%, 41% { transform: none; animation-timing-function: ease-out; }
  50% { transform: scale(1.04); animation-timing-function: ease-in; }
  59%, 100% { transform: none; }
}
@keyframes la-bacon-flip {
  0% { transform: none; }
  31% { transform: rotate(-45deg) scaleY(1) rotate(45deg); animation-timing-function: ease-in-out; }
  41% { transform: rotate(-45deg) scaleY(.8) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50% { transform: rotate(-45deg) scaleY(-1) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  59% { transform: rotate(-45deg) scaleY(1) rotate(45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: rotate(-45deg) scaleY(.82) rotate(45deg); animation-timing-function: ease-in-out; }
  74% { transform: rotate(-45deg) scaleY(1.05) rotate(45deg); animation-timing-function: ease-in-out; }
  83% { transform: rotate(-45deg) scaleY(.98) rotate(45deg); animation-timing-function: ease-in-out; }
  91%, 100% { transform: none; }
}
@keyframes la-bacon-spit-1 {
  0%, 3% { opacity: 0; transform: none; }
  5% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  22%, 100% { opacity: 0; transform: translate(-1.4px, -2.6px); }
}
@keyframes la-bacon-spit-2 {
  0%, 11% { opacity: 0; transform: none; }
  13% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  30%, 100% { opacity: 0; transform: translate(-.8px, -2.2px); }
}
@keyframes la-bacon-spit-3 {
  0%, 63% { opacity: 0; transform: none; }
  65% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  84%, 100% { opacity: 0; transform: translate(1.4px, 2.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-bacon .la-bacon__pan, .la-bacon .la-bacon__flip, .la-bacon .la-bacon__fx-spit-1, .la-bacon .la-bacon__fx-spit-2, .la-bacon .la-bacon__fx-spit-3 { animation: none !important; } }
`

export function BaconIcon({ size = 24, animate, className, ...props }: BaconIconProps) {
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
      className={`la-bacon${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bacon__pan">
        <g className="la-bacon__flip">
          <path d="M2.795 16.804c-.789-.79-1.09-2.018-.442-2.928 1.933-2.713 4.414-1.05 6.145-5.378 1.868-4.67 4.608-2.366 6.592-6.107.218-.412.78-.53 1.11-.2l5.005 5.005c.789.79 1.09 2.018.442 2.928-1.933 2.713-4.414 1.05-6.145 5.378-1.868 4.67-4.608 2.366-6.591 6.107-.22.412-.78.53-1.11.2z" />
          <path d="M4.5 18.5c2-5 5-2 7-7s5-2 7-7" />
        </g>
      </g>
      <path className="la-bacon__fx-spit-1" strokeWidth={1.6} d="M5 8.5h.01" />
      <path className="la-bacon__fx-spit-2" strokeWidth={1.6} d="M9.6 4.4h.01" />
      <path className="la-bacon__fx-spit-3" strokeWidth={1.6} d="M19.4 14.8h.01" />
    </svg>
  )
}

export default BaconIcon
