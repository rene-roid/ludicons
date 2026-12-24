import { type SVGProps } from 'react'

export interface GamepadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In play: a thumb works the D-pad, which goes down thick to the left and then to the right, and the two buttons are
// pressed one after the other.
const css = `
.la-gamepad .la-gamepad__pad { transform-box: view-box; transform-origin: 8px 12px; }
.la-gamepad:hover .la-gamepad__pad, .la-gamepad.la-on .la-gamepad__pad { animation: la-gamepad-pad 0.95s both; }
.la-gamepad:hover .la-gamepad__a, .la-gamepad.la-on .la-gamepad__a { animation: la-gamepad-a 0.95s both; }
.la-gamepad:hover .la-gamepad__b, .la-gamepad.la-on .la-gamepad__b { animation: la-gamepad-b 0.95s both; }
@keyframes la-gamepad-pad {
  0% { stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.68%, 20% { stroke-width: 3.3px; transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.84%, 43.16% { stroke-width: 3.3px; transform: translateX(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.11%, 100% { stroke-width: 2px; transform: none; }
}
@keyframes la-gamepad-a {
  0%, 38.95% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  50.53%, 56.84% { stroke-width: 4.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.84%, 100% { stroke-width: 2px; }
}
@keyframes la-gamepad-b {
  0%, 58.95% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  70.53%, 76.84% { stroke-width: 4.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-gamepad .la-gamepad__pad, .la-gamepad .la-gamepad__a, .la-gamepad .la-gamepad__b { animation: none !important; } }
`

export function GamepadIcon({ size = 24, animate, className, ...props }: GamepadIconProps) {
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
      className={`la-gamepad${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-gamepad__pad">
        <line x1="6" x2="10" y1="12" y2="12" />
        <line x1="8" x2="8" y1="10" y2="14" />
      </g>
      <line className="la-gamepad__a" x1="15" x2="15.01" y1="13" y2="13" />
      <line className="la-gamepad__b" x1="18" x2="18.01" y1="11" y2="11" />
      <rect width="20" height="12" x="2" y="6" rx="2" />
    </svg>
  )
}

export default GamepadIcon
