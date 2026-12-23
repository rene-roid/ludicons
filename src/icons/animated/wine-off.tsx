import { useId, type SVGProps } from 'react'

export interface WineOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No wine: the slash pulls back, the glass is whole again and wine is poured into it, but before it is full the slash slices
// down through stream and glass: the solid wine is held cut in two under the blow, then it drains away.
const css = `
.la-wine-off .la-wine-off__fx-full, .la-wine-off .la-wine-off__fx-wine, .la-wine-off .la-wine-off__fx-stream, .la-wine-off .la-wine-off__fx-gap { opacity: 0; }
.la-wine-off .la-wine-off__fx-wine { transform-box: view-box; transform-origin: 0 0; }
.la-wine-off:hover .la-wine-off__slash, .la-wine-off.la-on .la-wine-off__slash { animation: la-wine-off-slash 1.2s both; }
.la-wine-off:hover .la-wine-off__sign, .la-wine-off.la-on .la-wine-off__sign { animation: la-wine-off-sign 1.2s both; }
.la-wine-off:hover .la-wine-off__cut, .la-wine-off.la-on .la-wine-off__cut { animation: la-wine-off-cut 1.2s both; }
.la-wine-off:hover .la-wine-off__fx-full, .la-wine-off.la-on .la-wine-off__fx-full { animation: la-wine-off-fx-full 1.2s both; }
.la-wine-off:hover .la-wine-off__fx-gap, .la-wine-off.la-on .la-wine-off__fx-gap { animation: la-wine-off-fx-gap 1.2s both; }
.la-wine-off:hover .la-wine-off__fx-full-line, .la-wine-off.la-on .la-wine-off__fx-full-line { animation: la-wine-off-fx-full-line 1.2s both; }
.la-wine-off:hover .la-wine-off__fx-stream, .la-wine-off.la-on .la-wine-off__fx-stream { animation: la-wine-off-fx-stream 1.2s both; }
.la-wine-off:hover .la-wine-off__fx-wine, .la-wine-off.la-on .la-wine-off__fx-wine { animation: la-wine-off-fx-wine 1.2s both; }
@keyframes la-wine-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wine-off-sign {
  0% { transform: none; animation-timing-function: steps(1, end); }
  56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { transform: translate(.8px, .8px); animation-timing-function: steps(1, end); }
  70% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  83% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-wine-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-wine-off-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  56% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-wine-off-fx-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 1; animation-timing-function: steps(1, end); }
  97% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-wine-off-fx-full-line {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translateY(6px); animation-timing-function: steps(1, end); }
  100% { transform: translateY(6px); }
}
@keyframes la-wine-off-fx-stream {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  56% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-wine-off-fx-wine {
  0% { opacity: 0; transform: translate(12px, 16px); animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: translate(12px, 15.5px); animation-timing-function: cubic-bezier(.2, .5, .6, 1); }
  53% { opacity: 1; transform: translate(12px, 6px); animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: translate(12px, 6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: translate(12px, 15.6px); animation-timing-function: steps(1, end); }
  92.1% { opacity: 0; transform: translate(12px, 15.6px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(12px, 15.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-wine-off .la-wine-off__slash, .la-wine-off .la-wine-off__sign, .la-wine-off .la-wine-off__cut, .la-wine-off .la-wine-off__fx-full, .la-wine-off .la-wine-off__fx-gap, .la-wine-off .la-wine-off__fx-full-line, .la-wine-off .la-wine-off__fx-stream, .la-wine-off .la-wine-off__fx-wine { animation: none !important; } }
`

export function WineOffIcon({ size = 24, animate, className, ...props }: WineOffIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <clipPath id={`wine-off-bowl-${id}`}>
          <path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />
        </clipPath>
        <mask id={`wine-off-gap-${id}`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" stroke="none" />
          <path className="la-wine-off__fx-gap" d="m-1.3-2.7 28 28" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g className="la-wine-off__sign">
        <path d="M8 22h8" />
        <path d="M12 15v7" />
        <g className="la-wine-off__cut">
          <path d="M7 10h3m7 0h-1.343" />
          <path d="M7.307 7.307A12.3 12.3 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981Q8.807 2.511 9 2h6c1.5 4 2 6 2 8q-.001.613-.145 1.198" />
        </g>
        <g className="la-wine-off__fx-full">
          <path className="la-wine-off__fx-full-bowl" d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5" />
          <g clipPath={`url(#wine-off-bowl-${id})`}>
            <path className="la-wine-off__fx-full-line" d="M7 10h10" />
          </g>
          <path className="la-wine-off__fx-stream" pathLength={1} strokeWidth={2.4} d="M12 1.3v12.7" />
        </g>
        <g mask={`url(#wine-off-gap-${id})`}>
          <g clipPath={`url(#wine-off-bowl-${id})`}>
            <path className="la-wine-off__fx-wine" fill="currentColor" stroke="none" d="M-12 0h24v16h-24z" />
          </g>
        </g>
        <line className="la-wine-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
      </g>
    </svg>
  )
}

export default WineOffIcon
