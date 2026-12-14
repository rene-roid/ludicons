import type { SVGProps } from 'react'

export interface ChevronsRightLeftOffsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two-way traffic: the right chevron is drawn 3u back along its lane, held, and fired right into place; a beat later the
// left chevron is drawn back along its own lane and fired left into place, like a request and its reply.
// Each is drawn back away from the other and lands where it started: going further forward would bring the two arms
// level and the pair would read as a zigzag.
const css = `
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__first, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__first { animation: la-chevrons-right-left-offset-first 1.1s both; }
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__second, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__second { animation: la-chevrons-right-left-offset-second 1.1s both; }
@keyframes la-chevrons-right-left-offset-first {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 30% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-offset-second {
  0%, 22% { transform: none; animation-timing-function: ease-in-out; }
  44%, 52% { transform: translateX(3px); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-right-left-offset .la-chevrons-right-left-offset__first, .la-chevrons-right-left-offset .la-chevrons-right-left-offset__second { animation: none !important; } }
`

export function ChevronsRightLeftOffsetIcon({ size = 24, animate, className, ...props }: ChevronsRightLeftOffsetIconProps) {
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
      className={`la-chevrons-right-left-offset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-right-left-offset__second" d="m17 13-5-5 5-5" />
      <path className="la-chevrons-right-left-offset__first" d="m7 21 5-5-5-5" />
    </svg>
  )
}

export default ChevronsRightLeftOffsetIcon
