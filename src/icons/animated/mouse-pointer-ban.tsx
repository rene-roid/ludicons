import type { SVGProps } from 'react'

export interface MousePointerBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not allowed: the pointer steps up to the ban sign and clicks, turning solid; the sign throws it back to its corner
// and shakes its head, its bar swinging one way, the other and back.
const css = `
.la-mouse-pointer-ban .la-mouse-pointer-ban__pointer { transform-box: view-box; transform-origin: 2.5px 2.5px; }
.la-mouse-pointer-ban .la-mouse-pointer-ban__ban { transform-box: view-box; transform-origin: 16px 16px; }
.la-mouse-pointer-ban .la-mouse-pointer-ban__fx-solid { opacity: 0; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__pointer, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__pointer { animation: la-mouse-pointer-ban-click 1.15s both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__fx-solid, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__fx-solid { animation: la-mouse-pointer-ban-solid 1.15s steps(1, end) both; }
.la-mouse-pointer-ban:hover .la-mouse-pointer-ban__ban, .la-mouse-pointer-ban.la-on .la-mouse-pointer-ban__ban { animation: la-mouse-pointer-ban-no 1.15s both; }
@keyframes la-mouse-pointer-ban-click {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, .8, .7); }
  24%, 36% { transform: translate(2.2px, 2.2px) scale(.8); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  48%, 100% { transform: none; }
}
@keyframes la-mouse-pointer-ban-solid {
  0% { opacity: 0; }
  23.5% { opacity: 1; }
  37%, 100% { opacity: 0; }
}
@keyframes la-mouse-pointer-ban-no {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  46% { transform: rotate(-50deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { transform: rotate(50deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  78% { transform: rotate(-50deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer-ban .la-mouse-pointer-ban__pointer, .la-mouse-pointer-ban .la-mouse-pointer-ban__fx-solid, .la-mouse-pointer-ban .la-mouse-pointer-ban__ban { animation: none !important; } }
`

export function MousePointerBanIcon({ size = 24, animate, className, ...props }: MousePointerBanIconProps) {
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
      className={`la-mouse-pointer-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mouse-pointer-ban__pointer">
        <path d="M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" />
        <path className="la-mouse-pointer-ban__fx-solid" fill="currentColor" d="M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" />
      </g>
      <g className="la-mouse-pointer-ban__ban">
        <circle cx="16" cy="16" r="6" />
        <path d="m11.8 11.8 8.4 8.4" />
      </g>
    </svg>
  )
}

export default MousePointerBanIcon
