import { type SVGProps, useId } from 'react'

export interface SirenOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Silenced: the slash pulls out and the siren is whole again, its light goes round like its sibling and fires its
// rays, and the slash strikes it dead in the middle of a turn.
const css = `
.la-siren-off .la-siren-off__fx-w, .la-siren-off .la-siren-off__fx-nw, .la-siren-off .la-siren-off__fx-n, .la-siren-off .la-siren-off__fx-ne, .la-siren-off .la-siren-off__fx-e, .la-siren-off .la-siren-off__fx-lit, .la-siren-off .la-siren-off__fx-whole { opacity: 0; }
.la-siren-off .la-siren-off__beam { transform-box: view-box; transform-origin: 0px 0px; }
.la-siren-off:hover .la-siren-off__cut, .la-siren-off.la-on .la-siren-off__cut { animation: la-siren-off-cut 1.15s both; }
.la-siren-off:hover .la-siren-off__rays, .la-siren-off.la-on .la-siren-off__rays { animation: la-siren-off-rays 1.15s both; }
.la-siren-off:hover .la-siren-off__fx-whole, .la-siren-off.la-on .la-siren-off__fx-whole { animation: la-siren-off-whole 1.15s both; }
.la-siren-off:hover .la-siren-off__beam, .la-siren-off.la-on .la-siren-off__beam { animation: la-siren-off-beam 1.15s both; }
.la-siren-off:hover .la-siren-off__fx-lit, .la-siren-off.la-on .la-siren-off__fx-lit { animation: la-siren-off-lit 1.15s both; }
.la-siren-off:hover .la-siren-off__fx-w, .la-siren-off.la-on .la-siren-off__fx-w { animation: la-siren-off-w 1.15s both; }
.la-siren-off:hover .la-siren-off__fx-nw, .la-siren-off.la-on .la-siren-off__fx-nw { animation: la-siren-off-nw 1.15s both; }
.la-siren-off:hover .la-siren-off__fx-n, .la-siren-off.la-on .la-siren-off__fx-n { animation: la-siren-off-n 1.15s both; }
.la-siren-off:hover .la-siren-off__fx-ne, .la-siren-off.la-on .la-siren-off__fx-ne { animation: la-siren-off-ne 1.15s both; }
.la-siren-off:hover .la-siren-off__fx-e, .la-siren-off.la-on .la-siren-off__fx-e { animation: la-siren-off-e 1.15s both; }
.la-siren-off:hover .la-siren-off__slash, .la-siren-off.la-on .la-siren-off__slash { animation: la-siren-off-slash 1.15s both; }
.la-siren-off:hover .la-siren-off__jolt, .la-siren-off.la-on .la-siren-off__jolt { animation: la-siren-off-jolt 1.15s both; }
@keyframes la-siren-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.43% { opacity: 0; animation-timing-function: steps(1, end); }
  68.7%, 100% { opacity: 1; }
}
@keyframes la-siren-off-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.43% { opacity: 0; animation-timing-function: steps(1, end); }
  76.52%, 100% { opacity: 1; }
}
@keyframes la-siren-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.43% { opacity: 1; animation-timing-function: steps(1, end); }
  68.7%, 100% { opacity: 0; }
}
@keyframes la-siren-off-beam {
  0% { transform: translateX(6px) scaleX(0.01); animation-timing-function: linear; }
  10.43% { transform: translateX(6px) scaleX(0.01); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  22.49% { transform: translateX(6px) scaleX(1); animation-timing-function: linear; }
  26.22% { transform: translateX(6px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  38.27% { transform: translateX(18px) scaleX(0.01); animation-timing-function: steps(1, end); }
  39.13% { transform: translateX(6px) scaleX(0.01); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  51.18% { transform: translateX(6px) scaleX(1); animation-timing-function: linear; }
  54.91% { transform: translateX(6px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  66.97% { transform: translateX(18px) scaleX(0.01); animation-timing-function: steps(1, end); }
  67.83% { transform: translateX(6px) scaleX(0.01); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  79.88% { transform: translateX(6px) scaleX(1); animation-timing-function: linear; }
  83.61% { transform: translateX(6px) scaleX(1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  95.66% { transform: translateX(18px) scaleX(0.01); animation-timing-function: steps(1, end); }
  96.52% { transform: translateX(6px) scaleX(0.01); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-siren-off-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.43% { opacity: 1; animation-timing-function: steps(1, end); }
  68.7%, 100% { opacity: 0; }
}
@keyframes la-siren-off-w {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.7% { opacity: 1; animation-timing-function: steps(1, end); }
  19.9% { opacity: 0; animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; animation-timing-function: steps(1, end); }
  48.6% { opacity: 0; animation-timing-function: steps(1, end); }
  66.09% { opacity: 1; animation-timing-function: steps(1, end); }
  68.7%, 100% { opacity: 0; }
}
@keyframes la-siren-off-nw {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.3% { opacity: 1; animation-timing-function: steps(1, end); }
  25.36% { opacity: 0; animation-timing-function: steps(1, end); }
  42% { opacity: 1; animation-timing-function: steps(1, end); }
  54.05%, 100% { opacity: 0; }
}
@keyframes la-siren-off-n {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.76% { opacity: 1; animation-timing-function: steps(1, end); }
  30.81% { opacity: 0; animation-timing-function: steps(1, end); }
  47.45% { opacity: 1; animation-timing-function: steps(1, end); }
  59.5%, 100% { opacity: 0; }
}
@keyframes la-siren-off-ne {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.21% { opacity: 1; animation-timing-function: steps(1, end); }
  36.26% { opacity: 0; animation-timing-function: steps(1, end); }
  52.9% { opacity: 1; animation-timing-function: steps(1, end); }
  64.96%, 100% { opacity: 0; }
}
@keyframes la-siren-off-e {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.66% { opacity: 1; animation-timing-function: steps(1, end); }
  41.71% { opacity: 0; animation-timing-function: steps(1, end); }
  58.36% { opacity: 1; animation-timing-function: steps(1, end); }
  68.7%, 100% { opacity: 0; }
}
@keyframes la-siren-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.35% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.43% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  61.74% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.7%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-siren-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  67.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.61% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.3%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-siren-off .la-siren-off__cut, .la-siren-off .la-siren-off__rays, .la-siren-off .la-siren-off__fx-whole, .la-siren-off .la-siren-off__beam, .la-siren-off .la-siren-off__fx-lit, .la-siren-off .la-siren-off__fx-w, .la-siren-off .la-siren-off__fx-nw, .la-siren-off .la-siren-off__fx-n, .la-siren-off .la-siren-off__fx-ne, .la-siren-off .la-siren-off__fx-e, .la-siren-off .la-siren-off__slash, .la-siren-off .la-siren-off__jolt { animation: none !important; } }
`

export function SirenOffIcon({ size = 24, animate, className, ...props }: SirenOffIconProps) {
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
      className={`la-siren-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-siren-off-beam-${uid}`}><rect className="la-siren-off__beam" width="12" height="24" /></clipPath>
      </defs>
      <g className="la-siren-off__jolt">
        <g className="la-siren-off__rays">
          <path d="M12 2v1" />
          <path d="M18.5 4.5 18 5" />
          <path d="M2 12h1" />
          <path d="M21 12h1" />
        </g>
        <path className="la-siren-off__fx-w" d="M2 12h2" />
        <path className="la-siren-off__fx-nw" d="M4.2 4.2 6.1 6.1" />
        <path className="la-siren-off__fx-n" d="M12 1.8v2.6" />
        <path className="la-siren-off__fx-ne" d="M19.8 4.2 17.9 6.1" />
        <path className="la-siren-off__fx-e" d="M22 12h-2" />
        <path d="M12 12v6" />
        <g className="la-siren-off__cut">
          <path d="M12.707 7.05a5 5 0 0 1 4.243 4.243" />
          <path d="M17 17v1H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2" />
          <path d="M7 18v-6a5 5 0 0 1 1.464-3.536" />
        </g>
        <g clipPath={`url(#la-siren-off-beam-${uid})`}>
          <path className="la-siren-off__fx-lit" fill="currentColor" d="M7 18v-6a5 5 0 1 1 10 0v6z" />
        </g>
        <path className="la-siren-off__fx-whole" d="M7 18v-6a5 5 0 1 1 10 0v6M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" />
        <path className="la-siren-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default SirenOffIcon
