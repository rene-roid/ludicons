import type { SVGProps } from 'react'

export interface PiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pi radians is half a turn: the letter winds back and cartwheels half a turn onto its head, its legs trailing from the bar,
// holds a beat upside down, then goes another pi radians on round to land on its feet.
const css = `
.la-pi .la-pi__pi { transform-box: view-box; transform-origin: 12px 12px; }
.la-pi .la-pi__left { transform-box: view-box; transform-origin: 9px 4px; }
.la-pi .la-pi__right { transform-box: view-box; transform-origin: 15px 4px; }
.la-pi:hover .la-pi__pi, .la-pi.la-on .la-pi__pi { animation: la-pi-cartwheel 1.15s both; }
.la-pi:hover .la-pi__left, .la-pi.la-on .la-pi__left { animation: la-pi-left 1.15s both; }
.la-pi:hover .la-pi__right, .la-pi.la-on .la-pi__right { animation: la-pi-right 1.15s both; }
@keyframes la-pi-cartwheel {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: rotate(-16deg) scale(.88); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  42%, 52% { transform: rotate(180deg) scale(.88); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  82% { transform: rotate(360deg) scale(.88); animation-timing-function: ease-out; }
  94%, 99% { transform: rotate(360deg); animation-timing-function: step-end; }
  100% { transform: none; }
}
@keyframes la-pi-left {
  0%, 13% { transform: none; animation-timing-function: ease-in-out; }
  27% { transform: rotate(-20deg); animation-timing-function: ease-in-out; }
  46%, 52% { transform: none; animation-timing-function: ease-in-out; }
  66% { transform: rotate(-20deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@keyframes la-pi-right {
  0%, 13% { transform: none; animation-timing-function: ease-in-out; }
  27% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  46%, 52% { transform: none; animation-timing-function: ease-in-out; }
  66% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pi .la-pi__pi, .la-pi .la-pi__left, .la-pi .la-pi__right { animation: none !important; } }
`

export function PiIcon({ size = 24, animate, className, ...props }: PiIconProps) {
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
      className={`la-pi${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pi__pi">
        <line className="la-pi__left" x1="9" x2="9" y1="4" y2="20" />
        <path d="M4 7c0-1.7 1.3-3 3-3h13" />
        <path className="la-pi__right" d="M18 20c-1.7 0-3-1.3-3-3V4" />
      </g>
    </svg>
  )
}

export default PiIcon
