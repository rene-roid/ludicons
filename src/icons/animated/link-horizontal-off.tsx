import { useId, type SVGProps } from 'react'

export interface LinkHorizontalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Access denied: the slash pulls out, the link is whole and swells into its address bar, www is typed in, and the
// slash comes down and slices the bar clean in two; the halves slip apart and are the two loose links again.
const css = `
.la-link-horizontal-off .la-link-horizontal-off__fx-whole, .la-link-horizontal-off .la-link-horizontal-off__fx-bar, .la-link-horizontal-off .la-link-horizontal-off__fx-w1, .la-link-horizontal-off .la-link-horizontal-off__fx-w2, .la-link-horizontal-off .la-link-horizontal-off__fx-w3, .la-link-horizontal-off .la-link-horizontal-off__fx-half { opacity: 0; }
.la-link-horizontal-off:hover .la-link-horizontal-off__cut, .la-link-horizontal-off.la-on .la-link-horizontal-off__cut { animation: la-link-horizontal-off-cut 1.15s steps(1, end) both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-whole, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-whole { animation: la-link-horizontal-off-fx-whole 1.15s steps(1, end) both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-bar, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-bar { animation: la-link-horizontal-off-fx-bar 1.15s steps(1, end) both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-bar-in, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-bar-in { animation: la-link-horizontal-off-fx-bar-in 1.15s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-w1, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-w1 { animation: la-link-horizontal-off-fx-w1 1.15s steps(1, end) both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-w2, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-w2 { animation: la-link-horizontal-off-fx-w2 1.15s steps(1, end) both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-w3, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-w3 { animation: la-link-horizontal-off-fx-w3 1.15s steps(1, end) both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__fx-half, .la-link-horizontal-off.la-on .la-link-horizontal-off__fx-half { animation: la-link-horizontal-off-fx-half 1.15s steps(1, end) both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__low, .la-link-horizontal-off.la-on .la-link-horizontal-off__low { animation: la-link-horizontal-off-low 1.15s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__high, .la-link-horizontal-off.la-on .la-link-horizontal-off__high { animation: la-link-horizontal-off-high 1.15s both; }
.la-link-horizontal-off:hover .la-link-horizontal-off__slash, .la-link-horizontal-off.la-on .la-link-horizontal-off__slash { animation: la-link-horizontal-off-slash 1.15s both; }
@keyframes la-link-horizontal-off-cut {
  0% { opacity: 1; }
  9.57% { opacity: 0; }
  79.13%, 100% { opacity: 1; }
}
@keyframes la-link-horizontal-off-fx-whole {
  0% { opacity: 0; }
  9.57% { opacity: 1; }
  23.04%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-off-fx-bar {
  0% { opacity: 0; }
  9.57% { opacity: 1; }
  60.87%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-off-fx-bar-in {
  0% { d: path("M8 12H16"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  13.04% { d: path("M8 12H16"); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.13% { d: path("M8 12H16"); stroke-width: 4px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.09%, 100% { d: path("M7 12H17"); stroke-width: 12px; }
}
@keyframes la-link-horizontal-off-fx-w1 {
  0% { opacity: 0; }
  28.7% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-link-horizontal-off-fx-w2 {
  0% { opacity: 0; }
  35.65% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-link-horizontal-off-fx-w3 {
  0% { opacity: 0; }
  42.61% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-link-horizontal-off-fx-half {
  0% { opacity: 0; }
  60.87% { opacity: 1; }
  79.13%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-off-low {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60.87% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.96% { transform: translate(-.8px, 1.8px); animation-timing-function: steps(1, end); }
  79.13% { transform: translate(-.8px, 1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@keyframes la-link-horizontal-off-high {
  0% { transform: none; animation-timing-function: steps(1, end); }
  60.87% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.96% { transform: translate(.8px, -1.8px); animation-timing-function: steps(1, end); }
  79.13% { transform: translate(.8px, -1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@keyframes la-link-horizontal-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.57% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  9.65% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  53.91% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.87%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal-off .la-link-horizontal-off__cut, .la-link-horizontal-off .la-link-horizontal-off__fx-whole, .la-link-horizontal-off .la-link-horizontal-off__fx-bar, .la-link-horizontal-off .la-link-horizontal-off__fx-bar-in, .la-link-horizontal-off .la-link-horizontal-off__fx-w1, .la-link-horizontal-off .la-link-horizontal-off__fx-w2, .la-link-horizontal-off .la-link-horizontal-off__fx-w3, .la-link-horizontal-off .la-link-horizontal-off__fx-half, .la-link-horizontal-off .la-link-horizontal-off__low, .la-link-horizontal-off .la-link-horizontal-off__high, .la-link-horizontal-off .la-link-horizontal-off__slash { animation: none !important; } }
`

export function LinkHorizontalOffIcon({ size = 24, animate, className, ...props }: LinkHorizontalOffIconProps) {
  const id = `la-link-horizontal-off-${useId().replace(/\W/g, '')}`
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
      className={`la-link-horizontal-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-text`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g stroke="#000" strokeWidth={1.4}>
            <path className="la-link-horizontal-off__fx-w1" d="m5 9.9.8 4.2.8-3 .8 3 .8-4.2" />
            <path className="la-link-horizontal-off__fx-w2" d="m10.4 9.9.8 4.2.8-3 .8 3 .8-4.2" />
            <path className="la-link-horizontal-off__fx-w3" d="m15.8 9.9.8 4.2.8-3 .8 3 .8-4.2" />
          </g>
        </mask>
        <clipPath id={`${id}-low`}>
          <path d="M-2 1.2 21.8 25H-2z" />
        </clipPath>
        <clipPath id={`${id}-high`}>
          <path d="M2.2-1 26 22.8V-1z" />
        </clipPath>
      </defs>
      <g className="la-link-horizontal-off__low">
        <g className="la-link-horizontal-off__cut">
          <path d="M9 17H7A5 5 0 0 1 7 7" />
          <line x1="8" x2="12" y1="12" y2="12" />
        </g>
        <g className="la-link-horizontal-off__fx-half" fill="currentColor" stroke="none">
          <g clipPath={`url(#${id}-low)`}><path className="la-link-horizontal-off__fx-half-art" mask={`url(#${id}-text)`} d="M7 6h10a6 6 0 0 1 0 12H7A6 6 0 0 1 7 6z" /></g>
        </g>
      </g>
      <g className="la-link-horizontal-off__high">
        <g className="la-link-horizontal-off__cut">
          <path d="M15 7h2a5 5 0 0 1 4 8" />
        </g>
        <g className="la-link-horizontal-off__fx-half" fill="currentColor" stroke="none">
          <g clipPath={`url(#${id}-high)`}><path className="la-link-horizontal-off__fx-half-art" mask={`url(#${id}-text)`} d="M7 6h10a6 6 0 0 1 0 12H7A6 6 0 0 1 7 6z" /></g>
        </g>
      </g>
      <path className="la-link-horizontal-off__fx-whole" d="M9 17H7A5 5 0 0 1 7 7h2M15 7h2a5 5 0 1 1 0 10h-2" />
      <g className="la-link-horizontal-off__fx-bar" mask={`url(#${id}-text)`}>
        <path className="la-link-horizontal-off__fx-bar-in" d="M8 12h8" />
      </g>
      <line className="la-link-horizontal-off__slash" pathLength={1} x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )
}

export default LinkHorizontalOffIcon
