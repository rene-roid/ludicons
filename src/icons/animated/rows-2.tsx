import type { SVGProps } from 'react'

export interface Rows2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resizing a split view (as columns-2): the divider is grabbed and dragged up, giving the bottom pane the room, held
// there a beat, then dragged quickly down past the middle, giving it to the top pane, and eased back to the middle.
// Its ends slide along the side walls.
const css = `
.la-rows-2:hover .la-rows-2__divider, .la-rows-2.la-on .la-rows-2__divider { animation: la-rows-2-drag 1.1s both; }
@keyframes la-rows-2-drag {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  28%, 38% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  56%, 64% { transform: translateY(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rows-2 .la-rows-2__divider { animation: none !important; } }
`

export function Rows2Icon({ size = 24, animate, className, ...props }: Rows2IconProps) {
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
      className={`la-rows-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-rows-2__divider" d="M3 12h18" />
    </svg>
  )
}

export default Rows2Icon
