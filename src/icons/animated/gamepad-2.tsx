import { type SVGProps } from 'react'

export interface Gamepad2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In play: a thumb works the D-pad, which goes down thick to the left and then to the right, and the two buttons are
// pressed one after the other.
const css = `
.la-gamepad-2 .la-gamepad-2__pad { transform-box: view-box; transform-origin: 8px 11px; }
.la-gamepad-2:hover .la-gamepad-2__pad, .la-gamepad-2.la-on .la-gamepad-2__pad { animation: la-gamepad-2-pad 0.95s both; }
.la-gamepad-2:hover .la-gamepad-2__a, .la-gamepad-2.la-on .la-gamepad-2__a { animation: la-gamepad-2-a 0.95s both; }
.la-gamepad-2:hover .la-gamepad-2__b, .la-gamepad-2.la-on .la-gamepad-2__b { animation: la-gamepad-2-b 0.95s both; }
@keyframes la-gamepad-2-pad {
  0% { stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.68%, 20% { stroke-width: 3.3px; transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.84%, 43.16% { stroke-width: 3.3px; transform: translateX(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.11%, 100% { stroke-width: 2px; transform: none; }
}
@keyframes la-gamepad-2-a {
  0%, 38.95% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  50.53%, 56.84% { stroke-width: 4.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.84%, 100% { stroke-width: 2px; }
}
@keyframes la-gamepad-2-b {
  0%, 58.95% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  70.53%, 76.84% { stroke-width: 4.6px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-gamepad-2 .la-gamepad-2__pad, .la-gamepad-2 .la-gamepad-2__a, .la-gamepad-2 .la-gamepad-2__b { animation: none !important; } }
`

export function Gamepad2Icon({ size = 24, animate, className, ...props }: Gamepad2IconProps) {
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
      className={`la-gamepad-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-gamepad-2__pad">
        <line x1="6" x2="10" y1="11" y2="11" />
        <line x1="8" x2="8" y1="9" y2="13" />
      </g>
      <line className="la-gamepad-2__a" x1="15" x2="15.01" y1="12" y2="12" />
      <line className="la-gamepad-2__b" x1="18" x2="18.01" y1="10" y2="10" />
      <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />
    </svg>
  )
}

export default Gamepad2Icon
