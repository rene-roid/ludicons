import { type SVGProps, useId } from 'react'

export interface SirenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Alarm: the light goes round inside the dome twice, sweeping across it from side to side, and each ray stretches
// out in turn in the direction the light is facing.
const css = `
.la-siren .la-siren__fx-w { opacity: 0; }
.la-siren .la-siren__fx-nw { opacity: 0; }
.la-siren .la-siren__fx-n { opacity: 0; }
.la-siren .la-siren__fx-ne { opacity: 0; }
.la-siren .la-siren__fx-e { opacity: 0; }
.la-siren .la-siren__fx-lit { opacity: 0; }
.la-siren:hover .la-siren__fx-lit, .la-siren.la-on .la-siren__fx-lit { animation: la-siren-fx-lit 1.1s both; }
.la-siren:hover .la-siren__beam, .la-siren.la-on .la-siren__beam { animation: la-siren-beam 1.1s both; }
.la-siren:hover .la-siren__fx-w, .la-siren.la-on .la-siren__fx-w { animation: la-siren-fx-w 1.1s both; }
.la-siren:hover .la-siren__fx-nw, .la-siren.la-on .la-siren__fx-nw { animation: la-siren-fx-nw 1.1s both; }
.la-siren:hover .la-siren__fx-n, .la-siren.la-on .la-siren__fx-n { animation: la-siren-fx-n 1.1s both; }
.la-siren:hover .la-siren__fx-ne, .la-siren.la-on .la-siren__fx-ne { animation: la-siren-fx-ne 1.1s both; }
.la-siren:hover .la-siren__fx-e, .la-siren.la-on .la-siren__fx-e { animation: la-siren-fx-e 1.1s both; }
@keyframes la-siren-fx-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.82% { opacity: 1; animation-timing-function: steps(1, end); }
  95.45%, 100% { opacity: 0; }
}
@keyframes la-siren-beam {
  0%, 1.82% { transform: translate(-12.4px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.55% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.27% { transform: translate(12.4px, 0px); animation-timing-function: steps(1, end); }
  47.36% { transform: translate(-12.4px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70.91% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.55% { transform: translate(12.4px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-siren-fx-w {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  5.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  15.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  30.18% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  50.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  60.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  75.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  75.64% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-fx-nw {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  10.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  20.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  35.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  35.64% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  56.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  66.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  81.09% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-fx-n {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  16.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  26.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  41.09% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  61.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  71.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  86.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-fx-ne {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  21.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  31.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.36% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  46.55% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  67.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  77.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  92% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-siren-fx-e {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  27.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  37.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  52% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  72.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  82.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  97.45% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-siren .la-siren__fx-lit, .la-siren .la-siren__beam, .la-siren .la-siren__fx-w, .la-siren .la-siren__fx-nw, .la-siren .la-siren__fx-n, .la-siren .la-siren__fx-ne, .la-siren .la-siren__fx-e { animation: none !important; } }
`

export function SirenIcon({ size = 24, animate, className, ...props }: SirenIconProps) {
  const id = `la-siren-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-siren${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-beam`}>
          <rect className="la-siren__beam" x="6" y="5" width="12" height="14" />
        </clipPath>
      </defs>
      <path d="M7 18v-6a5 5 0 1 1 10 0v6" />
      <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" />
      <path d="M21 12h1" />
      <path d="M18.5 4.5 18 5" />
      <path d="M2 12h1" />
      <path d="M12 2v1" />
      <path d="m4.929 4.929.707.707" />
      <path d="M12 12v6" />
      <path className="la-siren__fx-w" pathLength={1} d="M2 12h2.2" />
      <path className="la-siren__fx-nw" pathLength={1} d="M4.93 4.93 6.4 6.4" />
      <path className="la-siren__fx-n" pathLength={1} d="M12 2v2.2" />
      <path className="la-siren__fx-ne" pathLength={1} d="M18.5 4.5 17 6" />
      <path className="la-siren__fx-e" pathLength={1} d="M22 12h-2.2" />
      <g clipPath={`url(#${id}-beam)`}>
        <path className="la-siren__fx-lit" fill="currentColor" d="M7 18v-6a5 5 0 1 1 10 0v6z" />
      </g>
    </svg>
  )
}

export default SirenIcon
