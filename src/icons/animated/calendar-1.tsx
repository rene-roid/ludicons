import { useId, type SVGProps } from 'react'

export interface Calendar1IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The first of the month: the page and its 1 are turned up over the rings, and on the fresh page the
// new 1 drops out from under the header and lands with a thud.
const css = `
.la-calendar-1__fx-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 21px; }
.la-calendar-1:hover .la-calendar-1__page, .la-calendar-1.la-on .la-calendar-1__page { animation: la-calendar-1-jolt 0.95s both; }
.la-calendar-1:hover .la-calendar-1__head, .la-calendar-1.la-on .la-calendar-1__head { animation: la-calendar-1-head 0.95s both; }
.la-calendar-1:hover .la-calendar-1__fx-leaf, .la-calendar-1.la-on .la-calendar-1__fx-leaf { animation: la-calendar-1-leaf 0.95s both; }
.la-calendar-1__one { transform-box: fill-box; transform-origin: center; }
.la-calendar-1:hover .la-calendar-1__thud, .la-calendar-1.la-on .la-calendar-1__thud { animation: la-calendar-1-thud .95s both; }
.la-calendar-1:hover .la-calendar-1__one, .la-calendar-1.la-on .la-calendar-1__one { animation: la-calendar-1-one .95s both; }
@keyframes la-calendar-1-one {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  15% { opacity: 1; transform: translateY(-1.2px) skewY(-9deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22% { opacity: 1; transform: translateY(-1.8px) skewY(-9deg); animation-timing-function: steps(1, end); }
  22.5% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  43% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  59%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-1-thud {
  0%, 58% { transform: none; animation-timing-function: ease-out; }
  63% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-calendar-1-leaf {
  0% { opacity: 0; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; transform: translateY(-4.4px) skewY(-9deg); animation-timing-function: ease-out; }
  15.92% { opacity: 1; transform: translateY(-6.2px) skewY(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  37.89% { opacity: 1; transform: translateY(-12px); animation-timing-function: steps(1, end); }
  38.95%, 100% { opacity: 0; transform: translateY(-12px); }
}
@keyframes la-calendar-1-head {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  15.92% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  32.59% { opacity: 1; transform: translateY(-2.8px); animation-timing-function: steps(1, end); }
  33.01% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.89%, 100% { opacity: 1; transform: none; }
}
@keyframes la-calendar-1-jolt {
  0%, 37.89% { transform: none; animation-timing-function: ease-out; }
  42.63% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  62.11%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-calendar-1 .la-calendar-1__page, .la-calendar-1 .la-calendar-1__head, .la-calendar-1 .la-calendar-1__fx-leaf, .la-calendar-1 .la-calendar-1__thud, .la-calendar-1 .la-calendar-1__one { animation: none !important; } }
`

export function Calendar1Icon({ size = 24, animate, className, ...props }: Calendar1IconProps) {
  const id = `la-calendar-1-${useId().replace(/[^\w-]/g, '')}`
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
      className={`la-calendar-1${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={id}>
          <rect x="4" y="10" width="16" height="10" />
        </clipPath>
      </defs>
      <g className="la-calendar-1__thud">
        <g className="la-calendar-1__page">
          <path d="M8 2v3" />
          <path d="M16 2v3" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path className="la-calendar-1__head" d="M3 9h18" />
          <path className="la-calendar-1__fx-leaf" d="M3.5 21h17" />
          <g clipPath={`url(#${id})`}>
            <path className="la-calendar-1__one" d="M11 13h1v4" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default Calendar1Icon
