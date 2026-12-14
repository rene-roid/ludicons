import type { SVGProps } from 'react'

export interface ChevronsDownUpOffsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two-way traffic: the down chevron draws back up, then shoots down its lane and eases back; as it settles, the up
// chevron draws back down and shoots up its own lane, like a download and an upload taking turns.
// They never move toward each other at the same time: their lanes overlap by 2u, so the arms would interlock.
const css = `
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__first, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__first { animation: la-chevrons-down-up-offset-first 1.1s both; }
.la-chevrons-down-up-offset:hover .la-chevrons-down-up-offset__second, .la-chevrons-down-up-offset.la-on .la-chevrons-down-up-offset__second { animation: la-chevrons-down-up-offset-second 1.1s both; }
@keyframes la-chevrons-down-up-offset-first {
  0%, 0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: translateY(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { transform: translateY(2.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-chevrons-down-up-offset-second {
  0%, 26% { transform: none; animation-timing-function: ease-in-out; }
  40% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translateY(-2.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76%, 100% { transform: none; }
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
