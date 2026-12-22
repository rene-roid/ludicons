import type { SVGProps } from 'react'

export interface Columns2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resizing a split view: the divider is grabbed and dragged over to the left, widening the right pane, held there a
// beat, then dragged quickly across past the middle to the right, widening the left pane, and eased back to the
// middle. The divider's ends slide along the frame's top and bottom edges, so it never leaves the frame.
const css = `
.la-columns-2:hover .la-columns-2__divider, .la-columns-2.la-on .la-columns-2__divider { animation: la-columns-2-drag 1.1s both; }
@keyframes la-columns-2-drag {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  28%, 38% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  56%, 64% { transform: translateX(4.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-2 .la-columns-2__divider { animation: none !important; } }
`

export function Columns2Icon({ size = 24, animate, className, ...props }: Columns2IconProps) {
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
      className={`la-columns-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-columns-2__divider" d="M12 3v18" />
    </svg>
  )
}

export default Columns2Icon
