import type { SVGProps } from 'react'

export interface Columns2PlusRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Insert a column on the right: the plus is the new column. It draws back, then is shot in through the gap in
// the frame's side, and the moment its arm reaches the divider the divider is knocked 3.6u over, widening the pane
// on its side, while the plus coasts on and stops 2u short of it (held in contact it would read as one glyph).
// After a short hold the divider slides home and herds the plus back out into its gap just ahead of it
// (columns-2's drag). At the peak the divider is still 3.4u clear of the far wall.
const css = `
.la-columns-2-plus-right:hover .la-columns-2-plus-right__plus, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__plus { animation: la-columns-2-plus-right-insert 1s both; }
.la-columns-2-plus-right:hover .la-columns-2-plus-right__divider, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__divider { animation: la-columns-2-plus-right-shove 1s both; }
@keyframes la-columns-2-plus-right-insert {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  10% { transform: translateX(.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  22% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  30%, 56% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-columns-2-plus-right-shove {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  34%, 50% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  82%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-columns-2-plus-right .la-columns-2-plus-right__plus, .la-columns-2-plus-right .la-columns-2-plus-right__divider { animation: none !important; } }
`

export function Columns2PlusRightIcon({ size = 24, animate, className, ...props }: Columns2PlusRightIconProps) {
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
      className={`la-columns-2-plus-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-columns-2-plus-right__divider" d="M12 3v18" />
      <g className="la-columns-2-plus-right__plus">
        <path d="M16 12h6" />
        <path d="M19 15V9" />
      </g>
      <path d="M21 5.536V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-.535" />
    </svg>
  )
}

export default Columns2PlusRightIcon
