import type { SVGProps } from 'react'

export interface CctvIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On watch: the camera slowly sweeps up, then all the way down, turning on the joint where it sits on its wall
// arm (so it never comes off the arm); it stops, as if it has spotted something, then snaps back to stare
// straight at you and its red light blinks twice.
const css = `
.la-cctv__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv:hover .la-cctv__cam, .la-cctv.la-on .la-cctv__cam { animation: la-cctv-sweep 1.25s both; }
.la-cctv:hover .la-cctv__led, .la-cctv.la-on .la-cctv__led { animation: la-cctv-blink 1.25s steps(1, end) both; }
@keyframes la-cctv-sweep {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28% { transform: rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56%, 63% { transform: rotate(-10deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-cctv-blink {
  0%, 76% { opacity: 1; }
  80% { opacity: 0; }
  85% { opacity: 1; }
  89% { opacity: 0; }
  94%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv .la-cctv__cam, .la-cctv .la-cctv__led { animation: none !important; } }
`

export function CctvIcon({ size = 24, animate, className, ...props }: CctvIconProps) {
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
      className={`la-cctv${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cctv__cam">
        <path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" />
        <path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
        <path className="la-cctv__led" d="M7 9h.01" />
      </g>
      <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" />
      <path d="M2 21v-4" />
    </svg>
  )
}

export default CctvIcon
