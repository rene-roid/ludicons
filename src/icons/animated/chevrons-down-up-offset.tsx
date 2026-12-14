import type { SVGProps } from 'react'

export interface ChevronsDownUpOffsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two-way traffic: the down chevron is drawn 3u back up its lane, held, and fired back down into place; a beat later the
// up chevron is drawn back down its own lane and fired up into place, like a download and an upload taking turns.
// Each is drawn back away from the other and lands where it started: going further forward would bring the two arms
// level and the pair would read as a zigzag.
const css = `
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__first, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__first { animation: la-chevrons-down-up-offset-first 1.1s both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__second, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__second { animation: la-chevrons-down-up-offset-second 1.1s both; }
@keyframes la-chevrons-down-up-offset-first {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 30% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-offset-second {
  0%, 22% { transform: none; animation-timing-function: ease-in-out; }
  44%, 52% { transform: translateY(3px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down-up-offset .la-chevrons-down-up-offset__first, .la-chevrons-down-up-offset .la-chevrons-down-up-offset__second { animation: none !important; } }
`

export function ChevronsDownUpOffsetIcon({ size = 24, animate, className, ...props }: ChevronsDownUpOffsetIconProps) {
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
      className={`la-chevrons-down-up-offset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-down-up-offset__second" d="m11 17 5-5 5 5" />
      <path className="la-chevrons-down-up-offset__first" d="m3 7 5 5 5-5" />
    </svg>
  )
}

export default ChevronsDownUpOffsetIcon
