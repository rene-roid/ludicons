import type { SVGProps } from 'react'

export interface ChevronsRightLeftOffsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two-way traffic: the right chevron draws back, then shoots right along its lane and eases back; as it settles, the left
// chevron draws back and shoots left along its own lane, like a request and its reply.
// They never move toward each other at the same time: their lanes overlap by 2u, so the arms would interlock.
const css = `
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__first, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__first { animation: la-chevrons-right-left-offset-first 1.1s both; }
.la-chevrons-right-left-offset:hover .la-chevrons-right-left-offset__second, .la-chevrons-right-left-offset.la-on .la-chevrons-right-left-offset__second { animation: la-chevrons-right-left-offset-second 1.1s both; }
@keyframes la-chevrons-right-left-offset-first {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { transform: translateX(2.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-chevrons-right-left-offset-second {
  0%, 26% { transform: none; animation-timing-function: ease-in-out; }
  40% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translateX(-2.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; }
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
