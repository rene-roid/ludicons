import type { SVGProps } from 'react'

export interface SunIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Too cool: the sun swells up into a big smiling face, a pair of sunglasses drops onto its nose and it sits there, beaming,
// its rays twinkling by turns; then the shades come off and it is just the sun again.
const css = `
.la-sun .la-sun__fx-ray-a, .la-sun .la-sun__fx-ray-b, .la-sun .la-sun__fx-eyes, .la-sun .la-sun__fx-smile, .la-sun .la-sun__fx-shades { opacity: 0; }
.la-sun .la-sun__fx-shades { transform-box: view-box; transform-origin: 12px 11px; }
.la-sun:hover .la-sun__rays, .la-sun.la-on .la-sun__rays { animation: la-sun-rays 1.2s both; }
.la-sun:hover .la-sun__disc, .la-sun.la-on .la-sun__disc { animation: la-sun-disc 1.2s both; }
.la-sun:hover .la-sun__face, .la-sun.la-on .la-sun__face { animation: la-sun-face 1.2s both; }
.la-sun:hover .la-sun__fx-ray-a, .la-sun.la-on .la-sun__fx-ray-a { animation: la-sun-ray-a 1.2s both; }
.la-sun:hover .la-sun__fx-ray-b, .la-sun.la-on .la-sun__fx-ray-b { animation: la-sun-ray-b 1.2s both; }
.la-sun:hover .la-sun__fx-eyes, .la-sun.la-on .la-sun__fx-eyes { animation: la-sun-eyes 1.2s both; }
.la-sun:hover .la-sun__fx-smile, .la-sun.la-on .la-sun__fx-smile { animation: la-sun-smile 1.2s both; }
.la-sun:hover .la-sun__fx-shades, .la-sun.la-on .la-sun__fx-shades { animation: la-sun-shades 1.2s both; }
@keyframes la-sun-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.7% { opacity: 0; animation-timing-function: steps(1, end); }
  98.3% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sun-disc {
  0% { r: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { r: 6.4px; animation-timing-function: steps(1, end); }
  80% { r: 6.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { r: 4px; }
  100% { r: 4px; }
}
@keyframes la-sun-face {
  0% { transform: none; animation-timing-function: steps(1, end); }
  34.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.2% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sun-ray-a {
  0% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.2% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { opacity: 1; stroke-dasharray: 1.4 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  49.2% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59.2% { opacity: 1; stroke-dasharray: 1.4 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.2% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.3% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
  100% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
}
@keyframes la-sun-ray-b {
  0% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  34.2% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  49.2% { opacity: 1; stroke-dasharray: 1.4 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59.2% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  69.2% { opacity: 1; stroke-dasharray: 1.4 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.3% { opacity: 1; stroke-dasharray: 0.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
  100% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
}
@keyframes la-sun-eyes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  34.2% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-sun-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  82.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-sun-shades {
  0% { opacity: 0; transform: translate(0px, -8px) rotate(-12deg); animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: translate(0px, -8px) rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  73.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  79.8% { opacity: 1; transform: translate(0px, -8px) rotate(10deg); animation-timing-function: steps(1, end); }
  80% { opacity: 0; transform: translate(0px, -8px) rotate(10deg); }
  100% { opacity: 0; transform: translate(0px, -8px) rotate(10deg); }
}
@media (prefers-reduced-motion: reduce) { .la-sun .la-sun__rays, .la-sun .la-sun__disc, .la-sun .la-sun__face, .la-sun .la-sun__fx-ray-a, .la-sun .la-sun__fx-ray-b, .la-sun .la-sun__fx-eyes, .la-sun .la-sun__fx-smile, .la-sun .la-sun__fx-shades { animation: none !important; } }
`

export function SunIcon({ size = 24, animate, className, ...props }: SunIconProps) {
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
      className={`la-sun${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-sun__face">
        <circle className="la-sun__disc" cx="12" cy="12" r="4" />
        <path className="la-sun__fx-eyes" strokeWidth={2.2} d="M9.7 10.7v.4M14.3 10.7v.4" />
        <path className="la-sun__fx-smile" strokeWidth={1.7} d="M9.5 15.3a3.6 3.6 0 0 0 5 0" />
        <path className="la-sun__fx-shades" fill="currentColor" stroke="none" d="M5 9.3h14v1.1l-1 .3c0 2.1-1 3.2-2.7 3.2-1.6 0-2.5-1-2.7-2.9h-1.2c-.2 1.9-1.1 2.9-2.7 2.9C7 13.9 6 12.8 6 10.7l-1-.3z" />
      </g>
      <g className="la-sun__rays">
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </g>
      <path className="la-sun__fx-ray-a" pathLength={5} d="M12 1v5" />
      <g transform="rotate(45 12 12)"><path className="la-sun__fx-ray-b" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(90 12 12)"><path className="la-sun__fx-ray-a" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(135 12 12)"><path className="la-sun__fx-ray-b" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(180 12 12)"><path className="la-sun__fx-ray-a" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(225 12 12)"><path className="la-sun__fx-ray-b" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(270 12 12)"><path className="la-sun__fx-ray-a" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(315 12 12)"><path className="la-sun__fx-ray-b" pathLength={5} d="M12 1v5" /></g>
    </svg>
  )
}

export default SunIcon
