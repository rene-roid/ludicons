import { type SVGProps, useId } from 'react'

export interface SirenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Wee-woo: the light goes round inside, sweeping solid across the dome from side to side, and long rays fire off in
// turn in the direction it is facing, three times round.
const css = `
.la-siren .la-siren__fx-w, .la-siren .la-siren__fx-nw, .la-siren .la-siren__fx-n, .la-siren .la-siren__fx-ne, .la-siren .la-siren__fx-e, .la-siren .la-siren__fx-lit { opacity: 0; }
.la-siren .la-siren__beam { transform-box: view-box; transform-origin: 0px 0px; }
.la-siren:hover .la-siren__rays, .la-siren.la-on .la-siren__rays { animation: la-siren-rays 1.15s both; }
.la-siren:hover .la-siren__beam, .la-siren.la-on .la-siren__beam { animation: la-siren-beam 1.15s both; }
.la-siren:hover .la-siren__fx-lit, .la-siren.la-on .la-siren__fx-lit { animation: la-siren-lit 1.15s both; }
.la-siren:hover .la-siren__fx-w, .la-siren.la-on .la-siren__fx-w { animation: la-siren-w 1.15s both; }
.la-siren:hover .la-siren__fx-nw, .la-siren.la-on .la-siren__fx-nw { animation: la-siren-nw 1.15s both; }
.la-siren:hover .la-siren__fx-n, .la-siren.la-on .la-siren__fx-n { animation: la-siren-n 1.15s both; }
.la-siren:hover .la-siren__fx-ne, .la-siren.la-on .la-siren__fx-ne { animation: la-siren-ne 1.15s both; }
.la-siren:hover .la-siren__fx-e, .la-siren.la-on .la-siren__fx-e { animation: la-siren-e 1.15s both; }
@keyframes la-siren-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.35% { opacity: 0; animation-timing-function: steps(1, end); }
  92.17%, 100% { opacity: 1; }
}
@keyframes la-siren-beam {
  0% { transform: translateX(6px) scaleX(0.01); animation-timing-function: linear; }
  4.35% { transform: translateX(6px) scaleX(0.01); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  16.4% { transform: translateX(6px) scaleX(1); animation-timing-function: linear; }
  20.13% { transform: translateX(6px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  32.18% { transform: translateX(18px) scaleX(0.01); animation-timing-function: steps(1, end); }
  33.04% { transform: translateX(6px) scaleX(0.01); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  45.1% { transform: translateX(6px) scaleX(1); animation-timing-function: linear; }
  48.83% { transform: translateX(6px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  60.88% { transform: translateX(18px) scaleX(0.01); animation-timing-function: steps(1, end); }
  61.74% { transform: translateX(6px) scaleX(0.01); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  73.79% { transform: translateX(6px) scaleX(1); animation-timing-function: linear; }
  77.52% { transform: translateX(6px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  89.57% { transform: translateX(18px) scaleX(0.01); animation-timing-function: steps(1, end); }
  90.43% { transform: translateX(6px) scaleX(0.01); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-siren-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.35% { opacity: 1; animation-timing-function: steps(1, end); }
  90.43%, 100% { opacity: 0; }
}
@keyframes la-siren-w {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; animation-timing-function: steps(1, end); }
  13.82% { opacity: 0; animation-timing-function: steps(1, end); }
  31.3% { opacity: 1; animation-timing-function: steps(1, end); }
  42.51% { opacity: 0; animation-timing-function: steps(1, end); }
  60% { opacity: 1; animation-timing-function: steps(1, end); }
  71.21%, 100% { opacity: 0; }
}
@keyframes la-siren-nw {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.22% { opacity: 1; animation-timing-function: steps(1, end); }
  19.27% { opacity: 0; animation-timing-function: steps(1, end); }
  35.91% { opacity: 1; animation-timing-function: steps(1, end); }
  47.97% { opacity: 0; animation-timing-function: steps(1, end); }
  64.61% { opacity: 1; animation-timing-function: steps(1, end); }
  76.66%, 100% { opacity: 0; }
}
@keyframes la-siren-n {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.67% { opacity: 1; animation-timing-function: steps(1, end); }
  24.72% { opacity: 0; animation-timing-function: steps(1, end); }
  41.37% { opacity: 1; animation-timing-function: steps(1, end); }
  53.42% { opacity: 0; animation-timing-function: steps(1, end); }
  70.06% { opacity: 1; animation-timing-function: steps(1, end); }
  82.11%, 100% { opacity: 0; }
}
@keyframes la-siren-ne {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.12% { opacity: 1; animation-timing-function: steps(1, end); }
  30.17% { opacity: 0; animation-timing-function: steps(1, end); }
  46.82% { opacity: 1; animation-timing-function: steps(1, end); }
  58.87% { opacity: 0; animation-timing-function: steps(1, end); }
  75.51% { opacity: 1; animation-timing-function: steps(1, end); }
  87.57%, 100% { opacity: 0; }
}
@keyframes la-siren-e {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  23.57% { opacity: 1; animation-timing-function: steps(1, end); }
  35.63% { opacity: 0; animation-timing-function: steps(1, end); }
  52.27% { opacity: 1; animation-timing-function: steps(1, end); }
  64.32% { opacity: 0; animation-timing-function: steps(1, end); }
  80.97% { opacity: 1; animation-timing-function: steps(1, end); }
  93.02%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-siren .la-siren__rays, .la-siren .la-siren__beam, .la-siren .la-siren__fx-lit, .la-siren .la-siren__fx-w, .la-siren .la-siren__fx-nw, .la-siren .la-siren__fx-n, .la-siren .la-siren__fx-ne, .la-siren .la-siren__fx-e { animation: none !important; } }
`

export function SirenIcon({ size = 24, animate, className, ...props }: SirenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <clipPath id={`la-siren-beam-${uid}`}><rect className="la-siren__beam" width="12" height="24" /></clipPath>
      </defs>
      <g className="la-siren__rays">
        <path d="M21 12h1" />
        <path d="M18.5 4.5 18 5" />
        <path d="M2 12h1" />
        <path d="M12 2v1" />
        <path d="m4.929 4.929.707.707" />
      </g>
      <path className="la-siren__fx-w" d="M2 12h2" />
      <path className="la-siren__fx-nw" d="M4.2 4.2 6.1 6.1" />
      <path className="la-siren__fx-n" d="M12 1.8v2.6" />
      <path className="la-siren__fx-ne" d="M19.8 4.2 17.9 6.1" />
      <path className="la-siren__fx-e" d="M22 12h-2" />
      <g clipPath={`url(#la-siren-beam-${uid})`}>
        <path className="la-siren__fx-lit" fill="currentColor" d="M7 18v-6a5 5 0 1 1 10 0v6z" />
      </g>
      <path d="M7 18v-6a5 5 0 1 1 10 0v6" />
      <path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" />
      <path d="M12 12v6" />
    </svg>
  )
}

export default SirenIcon
