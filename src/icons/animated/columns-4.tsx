import type { SVGProps } from 'react'

export interface Columns4IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging the first pane wider: its divider is pulled to the right and runs into the next divider, which is
// shoved into the next, so the panes on the right are squeezed narrower one after another, held, and then the
// drag lets go and the dividers ease back to even quarters, the first one leading. The dividers stay at least a
// unit clear of each other and of the wall.
const css = `
.la-columns-4:hover .la-columns-4__a, .la-columns-4.la-on .la-columns-4__a { animation: la-columns-4-a 1.25s both; }
.la-columns-4:hover .la-columns-4__b, .la-columns-4.la-on .la-columns-4__b { animation: la-columns-4-b 1.25s both; }
.la-columns-4:hover .la-columns-4__c, .la-columns-4.la-on .la-columns-4__c { animation: la-columns-4-c 1.25s both; }
@keyframes la-columns-4-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  38%, 58% { transform: translateX(3.2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-columns-4-b {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  40%, 58% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-columns-4-c {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  42%, 58% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-4 .la-columns-4__a, .la-columns-4 .la-columns-4__b, .la-columns-4 .la-columns-4__c { animation: none !important; } }
`

export function Columns4Icon({ size = 24, animate, className, ...props }: Columns4IconProps) {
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
      className={`la-columns-4${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path className="la-columns-4__a" d="M7.5 3v18" />
      <path className="la-columns-4__b" d="M12 3v18" />
      <path className="la-columns-4__c" d="M16.5 3v18" />
    </svg>
  )
}

export default Columns4Icon
