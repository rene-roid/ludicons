import { type SVGProps, useId } from 'react'

export interface ServerOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shut down: the slash pulls out, the cut racks close up and light up with their load lights running; then the
// slash strikes through them and the ink parts from the cut and drains away to both sides.
const css = `
.la-server-off .la-server-off__fx-whole { opacity: 0; }
.la-server-off .la-server-off__fx-on { opacity: 0; }
.la-server-off:hover .la-server-off__jolt, .la-server-off.la-on .la-server-off__jolt { animation: la-server-off-jolt 1.1s both; }
.la-server-off:hover .la-server-off__slash, .la-server-off.la-on .la-server-off__slash { animation: la-server-off-slash 1.1s both; }
.la-server-off:hover .la-server-off__cut, .la-server-off.la-on .la-server-off__cut { animation: la-server-off-cut 1.1s both; }
.la-server-off:hover .la-server-off__fx-whole, .la-server-off.la-on .la-server-off__fx-whole { animation: la-server-off-fx-whole 1.1s both; }
.la-server-off:hover .la-server-off__fx-on, .la-server-off.la-on .la-server-off__fx-on { animation: la-server-off-fx-on 1.1s both; }
.la-server-off:hover .la-server-off__load-a, .la-server-off.la-on .la-server-off__load-a { animation: la-server-off-load-a 1.1s both; }
.la-server-off:hover .la-server-off__load-b, .la-server-off.la-on .la-server-off__load-b { animation: la-server-off-load-b 1.1s both; }
.la-server-off:hover .la-server-off__work-a, .la-server-off.la-on .la-server-off__work-a { animation: la-server-off-work-a 1.1s both; }
.la-server-off:hover .la-server-off__work-b, .la-server-off.la-on .la-server-off__work-b { animation: la-server-off-work-b 1.1s both; }
.la-server-off:hover .la-server-off__slit, .la-server-off.la-on .la-server-off__slit { animation: la-server-off-slit 1.1s both; }
@keyframes la-server-off-jolt {
  0%, 55.91% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  60% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.55%, 100% { transform: none; }
}
@keyframes la-server-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.09% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  57.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-server-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  57.27%, 100% { opacity: 1; }
}
@keyframes la-server-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  57.27%, 100% { opacity: 0; }
}
@keyframes la-server-off-fx-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  97.73%, 100% { opacity: 0; }
}
@keyframes la-server-off-load-a {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  10% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.27% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-off-load-b {
  0% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  15.45% { transform: translateX(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.73% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-off-work-a {
  0%, 25.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.64% { transform: translateX(6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.73%, 100% { transform: none; }
}
@keyframes la-server-off-work-b {
  0%, 25.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.64% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.73%, 100% { transform: none; }
}
@keyframes la-server-off-slit {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  57.27%, 65.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 32; }
}
@media (prefers-reduced-motion: reduce) { .la-server-off .la-server-off__jolt, .la-server-off .la-server-off__slash, .la-server-off .la-server-off__cut, .la-server-off .la-server-off__fx-whole, .la-server-off .la-server-off__fx-on, .la-server-off .la-server-off__load-a, .la-server-off .la-server-off__load-b, .la-server-off .la-server-off__work-a, .la-server-off .la-server-off__work-b, .la-server-off .la-server-off__slit { animation: none !important; } }
`

export function ServerOffIcon({ size = 24, animate, className, ...props }: ServerOffIconProps) {
  const id = `la-server-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-server-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}>
          <rect className="la-server-off__load-a" width="24" height="12" />
        </clipPath>
        <clipPath id={`${id}-bottom`}>
          <rect className="la-server-off__load-b" y="12" width="24" height="12" />
        </clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth="2.6">
            <path className="la-server-off__work-a" d="M10.5 6h1.5" />
            <path className="la-server-off__work-b" d="M16.5 18h1.5" />
          </g>
          <path className="la-server-off__slit" pathLength={1} stroke="#000" strokeWidth="5" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-server-off__jolt">
        <g className="la-server-off__cut">
          <path d="M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5" />
          <path d="M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2z" />
          <path d="M22 17v-1a2 2 0 0 0-2-2h-1" />
          <path d="M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8z" />
          <path d="M6 18h.01" />
        </g>
        <g className="la-server-off__fx-whole">
          <path className="la-server-off__fx-whole-racks" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
          <path className="la-server-off__fx-whole-racks" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
          <path className="la-server-off__fx-whole-racks" d="M6 6h.01M6 18h.01" />
        </g>
        <g mask={`url(#${id}-face)`}>
          <g clipPath={`url(#${id}-top)`}>
            <path className="la-server-off__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
          </g>
          <g clipPath={`url(#${id}-bottom)`}>
            <path className="la-server-off__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
          </g>
        </g>
        <path className="la-server-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default ServerOffIcon
