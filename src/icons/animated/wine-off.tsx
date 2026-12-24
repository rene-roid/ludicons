import { type SVGProps, useId } from 'react'

export interface WineOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No wine: the slash pulls out and the glass fills up solid to its line; then the slash is drawn across it and the
// wine sinks away.
const css = `
.la-wine-off .la-wine-off__fx-whole, .la-wine-off .la-wine-off__fx-wine { opacity: 0; }
.la-wine-off:hover .la-wine-off__slash, .la-wine-off.la-on .la-wine-off__slash { animation: la-wine-off-slash 1.05s both; }
.la-wine-off:hover .la-wine-off__cut, .la-wine-off.la-on .la-wine-off__cut { animation: la-wine-off-cut 1.05s both; }
.la-wine-off:hover .la-wine-off__parts, .la-wine-off.la-on .la-wine-off__parts { animation: la-wine-off-parts 1.05s both; }
.la-wine-off:hover .la-wine-off__fx-whole, .la-wine-off.la-on .la-wine-off__fx-whole { animation: la-wine-off-fx-whole 1.05s both; }
.la-wine-off:hover .la-wine-off__fx-wine, .la-wine-off.la-on .la-wine-off__fx-wine { animation: la-wine-off-fx-wine 1.05s both; }
@keyframes la-wine-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  45.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  56.19%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wine-off-cut {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  45.71% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  56.19%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wine-off-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.29% { opacity: 0; animation-timing-function: steps(1, end); }
  56.38%, 100% { opacity: 1; }
}
@keyframes la-wine-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.29% { opacity: 1; animation-timing-function: steps(1, end); }
  56.38%, 100% { opacity: 0; }
}
@keyframes la-wine-off-fx-wine {
  0% { opacity: 0; transform: translate(0px, 6.5px); animation-timing-function: steps(1, end); }
  13.33% { opacity: 1; transform: translate(0px, 6.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95%, 58.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.24% { opacity: 1; transform: translate(0px, 6.5px); animation-timing-function: steps(1, end); }
  95.33%, 100% { opacity: 0; transform: translate(0px, 6.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-wine-off .la-wine-off__slash, .la-wine-off .la-wine-off__cut, .la-wine-off .la-wine-off__parts, .la-wine-off .la-wine-off__fx-whole, .la-wine-off .la-wine-off__fx-wine { animation: none !important; } }
`

export function WineOffIcon({ size = 24, animate, className, ...props }: WineOffIconProps) {
  const id = `la-wine-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wine-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-bowl`}>
          <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />
        </clipPath>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-wine-off__cut" pathLength={1} stroke="#000" strokeWidth={3.6} strokeLinecap="butt" d="m3.24.76 20 20" />
        </mask>
      </defs>
      <path d="M8 22h8" />
      <path d="M12 15v7" />
      <g className="la-wine-off__parts">
        <path d="M7 10h3m7 0h-1.343" />
        <path d="M7.307 7.307A12.3 12.3 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981Q8.807 2.511 9 2h6c1.5 4 2 6 2 8q-.001.613-.145 1.198" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <g className="la-wine-off__fx-whole">
          <path className="la-wine-off__fx-whole-p" d="M7 10h10" />
          <path className="la-wine-off__fx-whole-p" d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />
        </g>
        <g clipPath={`url(#${id}-bowl)`}>
          <path className="la-wine-off__fx-wine" fill="currentColor" stroke="none" d="M6 9.5h12V16H6z" />
        </g>
      </g>
      <line className="la-wine-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )
}

export default WineOffIcon
