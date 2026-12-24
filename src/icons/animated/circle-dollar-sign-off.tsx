import { type SVGProps, useId } from 'react'

export interface CircleDollarSignOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Payment off: the slash pulls out and the coin closes up; its sign is written again in one bold sweep and thins back
// to its line, and the slash strikes through it from corner to corner, cutting it open again.
const css = `
.la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-whole { opacity: 0; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__cut, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__cut { animation: la-circle-dollar-sign-off-cut 0.95s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-whole, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-whole { animation: la-circle-dollar-sign-off-whole 0.95s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-whole-sign, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-whole-sign { animation: la-circle-dollar-sign-off-weight 0.95s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-whole-s, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-whole-s { animation: la-circle-dollar-sign-off-s 0.95s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__fx-whole-bar, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__fx-whole-bar { animation: la-circle-dollar-sign-off-bar 0.95s both; }
.la-circle-dollar-sign-off:hover .la-circle-dollar-sign-off__slash, .la-circle-dollar-sign-off.la-on .la-circle-dollar-sign-off__slash { animation: la-circle-dollar-sign-off-slash 0.95s both; }
@keyframes la-circle-dollar-sign-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.63% { opacity: 0; animation-timing-function: steps(1, end); }
  63%, 100% { opacity: 1; }
}
@keyframes la-circle-dollar-sign-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.63% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@keyframes la-circle-dollar-sign-off-weight {
  0%, 18% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 40% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 100% { stroke-width: 2px; }
}
@keyframes la-circle-dollar-sign-off-s {
  0%, 3.16% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, .05, .4, 1); }
  46.32% { stroke-dasharray: 1.05 .5; stroke-dashoffset: -1.55; animation-timing-function: steps(1, end); }
  46.84%, 100% { stroke-dasharray: 1.05 .5; stroke-dashoffset: 0; }
}
@keyframes la-circle-dollar-sign-off-bar {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.68% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; opacity: 1; animation-timing-function: steps(1, end); }
  13.79% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -1.03; opacity: 0; animation-timing-function: steps(1, end); }
  44.21% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: -0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  53.68%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-circle-dollar-sign-off-slash {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.89% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  18% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  64.21% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  87%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-dollar-sign-off .la-circle-dollar-sign-off__cut, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-whole, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-whole-sign, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-whole-s, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__fx-whole-bar, .la-circle-dollar-sign-off .la-circle-dollar-sign-off__slash { animation: none !important; } }
`

export function CircleDollarSignOffIcon({ size = 24, animate, className, ...props }: CircleDollarSignOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-circle-dollar-sign-off-gap-${uid}`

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
      className={`la-circle-dollar-sign-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={gapId}>
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-circle-dollar-sign-off__slash" pathLength={1} d="m2 2 20 20" stroke="#000" strokeWidth={6} />
        </mask>
      </defs>
      <g className="la-circle-dollar-sign-off__cut">
        <path d="M12 18v-2" />
        <path d="M12 6.344V6" />
        <path d="M15.414 15.414A2 2 0 0 1 14 16H8" />
        <path d="M16 8h-2.344" />
        <path d="M19.071 19.071A1 1 0 0 1 4.93 4.93" />
        <path d="M8.357 2.687a10 10 0 0 1 12.956 12.956" />
        <path d="M8.586 8.586A2 2 0 0 0 10 12h2" />
      </g>
      <g className="la-circle-dollar-sign-off__fx-whole" mask={`url(#${gapId})`}>
        <circle className="la-circle-dollar-sign-off__fx-whole-ring" cx="12" cy="12" r="10" />
        <g className="la-circle-dollar-sign-off__fx-whole-sign">
          <path className="la-circle-dollar-sign-off__fx-whole-s" pathLength={1} d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
          <path className="la-circle-dollar-sign-off__fx-whole-bar" pathLength={1} d="M12 18V6" />
        </g>
      </g>
      <path className="la-circle-dollar-sign-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CircleDollarSignOffIcon
