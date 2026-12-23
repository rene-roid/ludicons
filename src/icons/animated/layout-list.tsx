import type { SVGProps } from 'react'

export interface LayoutListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The list loads: the lines of text are pulled back into their pictures, bottom one first; then the first picture comes in solid and
// shoots out its two lines, and the second one after it.
const css = `
.la-layout-list .la-layout-list__fx-one, .la-layout-list .la-layout-list__fx-two { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-layout-list:hover .la-layout-list__a, .la-layout-list.la-on .la-layout-list__a { animation: la-layout-list-a 1.1s both; }
.la-layout-list:hover .la-layout-list__b, .la-layout-list.la-on .la-layout-list__b { animation: la-layout-list-b 1.1s both; }
.la-layout-list:hover .la-layout-list__c, .la-layout-list.la-on .la-layout-list__c { animation: la-layout-list-c 1.1s both; }
.la-layout-list:hover .la-layout-list__d, .la-layout-list.la-on .la-layout-list__d { animation: la-layout-list-d 1.1s both; }
.la-layout-list:hover .la-layout-list__fx-one, .la-layout-list.la-on .la-layout-list__fx-one { animation: la-layout-list-one 1.1s both; }
.la-layout-list:hover .la-layout-list__fx-two, .la-layout-list.la-on .la-layout-list__fx-two { animation: la-layout-list-two 1.1s both; }
@keyframes la-layout-list-a {
  0%, 12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  22% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  22.1%, 31% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  31.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-layout-list-b {
  0%, 8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  18.1%, 37% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  37.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-layout-list-c {
  0%, 4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  14% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  14.1%, 53% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  53.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-layout-list-d {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  10% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  10.1%, 59% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  59.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-layout-list-one {
  0%, 22% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  62%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-layout-list-two {
  0%, 44% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  86%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-layout-list .la-layout-list__a, .la-layout-list .la-layout-list__b, .la-layout-list .la-layout-list__c, .la-layout-list .la-layout-list__d, .la-layout-list .la-layout-list__fx-one, .la-layout-list .la-layout-list__fx-two { animation: none !important; } }
`

export function LayoutListIcon({ size = 24, animate, className, ...props }: LayoutListIconProps) {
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
      className={`la-layout-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-layout-list__fx-one" x="3" y="3" width="7" height="7" fill="currentColor" stroke="none" />
      <rect className="la-layout-list__fx-two" x="3" y="14" width="7" height="7" fill="currentColor" stroke="none" />
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
      <path className="la-layout-list__a" pathLength={1} d="M14 4h7" />
      <path className="la-layout-list__b" pathLength={1} d="M14 9h7" />
      <path className="la-layout-list__c" pathLength={1} d="M14 15h7" />
      <path className="la-layout-list__d" pathLength={1} d="M14 20h7" />
    </svg>
  )
}

export default LayoutListIcon
