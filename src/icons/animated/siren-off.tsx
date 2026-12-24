import { type SVGProps, useId } from 'react'

export interface SirenOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Silenced: the slash pulls out and the siren is whole again; its light sweeps in across the dome and the rays go
// out in turn, and the slash strikes through it: the light parts from the cut and drains away to both sides.
const css = `
.la-siren-off .la-siren-off__fx-w { opacity: 0; }
.la-siren-off .la-siren-off__fx-nw { opacity: 0; }
.la-siren-off .la-siren-off__fx-n { opacity: 0; }
.la-siren-off .la-siren-off__fx-ne { opacity: 0; }
.la-siren-off .la-siren-off__fx-e { opacity: 0; }
.la-siren-off .la-siren-off__fx-whole { opacity: 0; }
.la-siren-off .la-siren-off__fx-lit { opacity: 0; }
.la-siren-off:hover .la-siren-off__jolt, .la-siren-off.la-on .la-siren-off__jolt { animation: la-siren-off-jolt 1.1s both; }
.la-siren-off:hover .la-siren-off__slash, .la-siren-off.la-on .la-siren-off__slash { animation: la-siren-off-slash 1.1s both; }
.la-siren-off:hover .la-siren-off__cut, .la-siren-off.la-on .la-siren-off__cut { animation: la-siren-off-cut 1.1s both; }
.la-siren-off:hover .la-siren-off__fx-whole, .la-siren-off.la-on .la-siren-off__fx-whole { animation: la-siren-off-fx-whole 1.1s both; }
.la-siren-off:hover .la-siren-off__fx-lit, .la-siren-off.la-on .la-siren-off__fx-lit { animation: la-siren-off-fx-lit 1.1s both; }
.la-siren-off:hover .la-siren-off__beam, .la-siren-off.la-on .la-siren-off__beam { animation: la-siren-off-beam 1.1s both; }
.la-siren-off:hover .la-siren-off__slit, .la-siren-off.la-on .la-siren-off__slit { animation: la-siren-off-slit 1.1s both; }
.la-siren-off:hover .la-siren-off__fx-w, .la-siren-off.la-on .la-siren-off__fx-w { animation: la-siren-off-fx-w 1.1s both; }
.la-siren-off:hover .la-siren-off__fx-nw, .la-siren-off.la-on .la-siren-off__fx-nw { animation: la-siren-off-fx-nw 1.1s both; }
.la-siren-off:hover .la-siren-off__fx-n, .la-siren-off.la-on .la-siren-off__fx-n { animation: la-siren-off-fx-n 1.1s both; }
.la-siren-off:hover .la-siren-off__fx-ne, .la-siren-off.la-on .la-siren-off__fx-ne { animation: la-siren-off-fx-ne 1.1s both; }
.la-siren-off:hover .la-siren-off__fx-e, .la-siren-off.la-on .la-siren-off__fx-e { animation: la-siren-off-fx-e 1.1s both; }
@keyframes la-siren-off-jolt {
  0%, 55.91% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  60% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.55%, 100% { transform: none; }
}
@keyframes la-siren-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.09% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  57.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-siren-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  57.27%, 100% { opacity: 1; }
}
@keyframes la-siren-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  57.27%, 100% { opacity: 0; }
}
@keyframes la-siren-off-fx-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  90.91%, 100% { opacity: 0; }
}
@keyframes la-siren-off-beam {
  0%, 10% { transform: translate(-12.4px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.45%, 100% { transform: none; }
}
@keyframes la-siren-off-slit {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  57.27%, 63.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 19; }
}
@keyframes la-siren-off-fx-w {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  11.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  21.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  36.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-off-fx-nw {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  17.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  27.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  42% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-off-fx-n {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  22.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  32.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47.45% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-off-fx-ne {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  28.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  38.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  52.91% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-off-fx-e {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  33.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  43.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  58.36% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-siren-off .la-siren-off__jolt, .la-siren-off .la-siren-off__slash, .la-siren-off .la-siren-off__cut, .la-siren-off .la-siren-off__fx-whole, .la-siren-off .la-siren-off__fx-lit, .la-siren-off .la-siren-off__beam, .la-siren-off .la-siren-off__slit, .la-siren-off .la-siren-off__fx-w, .la-siren-off .la-siren-off__fx-nw, .la-siren-off .la-siren-off__fx-n, .la-siren-off .la-siren-off__fx-ne, .la-siren-off .la-siren-off__fx-e { animation: none !important; } }
`

export function SirenOffIcon({ size = 24, animate, className, ...props }: SirenOffIconProps) {
  const id = `la-siren-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-siren-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-beam`}>
          <rect className="la-siren-off__beam" x="6" y="5" width="12" height="14" />
        </clipPath>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-siren-off__slit" pathLength={1} stroke="#000" strokeWidth="5" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-siren-off__jolt">
        <path d="M12 12v6" />
        <path d="M12 2v1" />
        <path d="M18.5 4.5 18 5" />
        <path d="M2 12h1" />
        <path d="M21 12h1" />
        <path className="la-siren-off__fx-w" pathLength={1} d="M2 12h2.2" />
        <path className="la-siren-off__fx-nw" pathLength={1} d="M4.93 4.93 6.4 6.4" />
        <path className="la-siren-off__fx-n" pathLength={1} d="M12 2v2.2" />
        <path className="la-siren-off__fx-ne" pathLength={1} d="M18.5 4.5 17 6" />
        <path className="la-siren-off__fx-e" pathLength={1} d="M22 12h-2.2" />
        <g className="la-siren-off__cut">
          <path d="M12.707 7.05a5 5 0 0 1 4.243 4.243" />
          <path d="M17 17v1H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2" />
          <path d="M7 18v-6a5 5 0 0 1 1.464-3.536" />
        </g>
        <path className="la-siren-off__fx-whole" d="M7 18v-6a5 5 0 1 1 10 0v6M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" />
        <g mask={`url(#${id}-cut)`}>
          <g clipPath={`url(#${id}-beam)`}>
            <path className="la-siren-off__fx-lit" fill="currentColor" d="M7 18v-6a5 5 0 1 1 10 0v6z" />
          </g>
        </g>
        <path className="la-siren-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default SirenOffIcon
