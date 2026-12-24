import type { SVGProps } from 'react'

export interface SunMediumPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good morning: the sun swells up into a round face, fast asleep; it gives a big yawn, opens its eyes, and with a smile
// its rays spring open from the top down both sides.
const css = `
.la-sun-medium-playful .la-sun-medium-playful__fx-ray-0, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-1, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-2, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-3, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-4, .la-sun-medium-playful .la-sun-medium-playful__fx-shut, .la-sun-medium-playful .la-sun-medium-playful__fx-eyes, .la-sun-medium-playful .la-sun-medium-playful__fx-smile, .la-sun-medium-playful .la-sun-medium-playful__fx-yawn { opacity: 0; }
.la-sun-medium-playful .la-sun-medium-playful__fx-yawn { transform-box: view-box; transform-origin: 12px 15px; }
.la-sun-medium-playful:hover .la-sun-medium-playful__rays, .la-sun-medium-playful.la-on .la-sun-medium-playful__rays { animation: la-sun-medium-playful-rays 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__disc, .la-sun-medium-playful.la-on .la-sun-medium-playful__disc { animation: la-sun-medium-playful-disc 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-ray-0, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-ray-0 { animation: la-sun-medium-playful-ray-0 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-ray-1, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-ray-1 { animation: la-sun-medium-playful-ray-1 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-ray-2, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-ray-2 { animation: la-sun-medium-playful-ray-2 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-ray-3, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-ray-3 { animation: la-sun-medium-playful-ray-3 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-ray-4, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-ray-4 { animation: la-sun-medium-playful-ray-4 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-shut, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-shut { animation: la-sun-medium-playful-shut 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-eyes, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-eyes { animation: la-sun-medium-playful-eyes 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-smile, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-smile { animation: la-sun-medium-playful-eyes 1.2s both; }
.la-sun-medium-playful:hover .la-sun-medium-playful__fx-yawn, .la-sun-medium-playful.la-on .la-sun-medium-playful__fx-yawn { animation: la-sun-medium-playful-yawn 1.2s both; }
@keyframes la-sun-medium-playful-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.7% { opacity: 0; animation-timing-function: steps(1, end); }
  98.3% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-sun-medium-playful-disc {
  0% { r: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { r: 6.4px; animation-timing-function: steps(1, end); }
  80% { r: 6.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { r: 4px; }
  100% { r: 4px; }
}
@keyframes la-sun-medium-playful-ray-0 {
  0% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: steps(1, end); }
  46.7% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.3% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.3% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
  100% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
}
@keyframes la-sun-medium-playful-ray-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.7% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.3% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
  100% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
}
@keyframes la-sun-medium-playful-ray-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: steps(1, end); }
  53.3% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.3% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
  100% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
}
@keyframes la-sun-medium-playful-ray-3 {
  0% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: steps(1, end); }
  56.7% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.3% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.3% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
  100% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
}
@keyframes la-sun-medium-playful-ray-4 {
  0% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.8% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 0.3 60; stroke-dashoffset: -0.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.7% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  78.3% { opacity: 1; stroke-dasharray: 1.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.2% { opacity: 1; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; animation-timing-function: steps(1, end); }
  98.3% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
  100% { opacity: 0; stroke-dasharray: 1.05 60; stroke-dashoffset: -2; }
}
@keyframes la-sun-medium-playful-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; animation-timing-function: steps(1, end); }
  46.7% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-sun-medium-playful-eyes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.7% { opacity: 1; animation-timing-function: steps(1, end); }
  82.5% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-sun-medium-playful-yawn {
  0% { opacity: 0; transform: scale(0.45); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: scale(0.45); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.5% { opacity: 1; transform: scale(0.5); animation-timing-function: steps(1, end); }
  46.7% { opacity: 0; transform: scale(0.5); }
  100% { opacity: 0; transform: scale(0.5); }
}
@media (prefers-reduced-motion: reduce) { .la-sun-medium-playful .la-sun-medium-playful__rays, .la-sun-medium-playful .la-sun-medium-playful__disc, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-0, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-1, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-2, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-3, .la-sun-medium-playful .la-sun-medium-playful__fx-ray-4, .la-sun-medium-playful .la-sun-medium-playful__fx-shut, .la-sun-medium-playful .la-sun-medium-playful__fx-eyes, .la-sun-medium-playful .la-sun-medium-playful__fx-smile, .la-sun-medium-playful .la-sun-medium-playful__fx-yawn { animation: none !important; } }
`

export function SunMediumPlayfulIcon({ size = 24, animate, className, ...props }: SunMediumPlayfulIconProps) {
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
      className={`la-sun-medium-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-sun-medium-playful__disc" cx="12" cy="12" r="4" />
      <path className="la-sun-medium-playful__fx-shut" strokeWidth={1.7} d="M8.3 10.6q1.2 1.2 2.4 0M13.3 10.6q1.2 1.2 2.4 0" />
      <ellipse className="la-sun-medium-playful__fx-yawn" cx="12" cy="14.7" rx="1.7" ry="2" fill="currentColor" stroke="none" />
      <path className="la-sun-medium-playful__fx-eyes" strokeWidth={2.2} d="M9.7 10.3v.6M14.3 10.3v.6" />
      <path className="la-sun-medium-playful__fx-smile" strokeWidth={1.7} d="M9 14a3.6 3.6 0 0 0 6 0" />
      <g className="la-sun-medium-playful__rays">
        <path d="M12 3v1" />
        <path d="M12 20v1" />
        <path d="M3 12h1" />
        <path d="M20 12h1" />
        <path d="m18.364 5.636-.707.707" />
        <path d="m6.343 17.657-.707.707" />
        <path d="m5.636 5.636.707.707" />
        <path d="m17.657 17.657.707.707" />
      </g>
      <path className="la-sun-medium-playful__fx-ray-0" pathLength={5} d="M12 1v5" />
      <g transform="rotate(45 12 12)"><path className="la-sun-medium-playful__fx-ray-1" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(90 12 12)"><path className="la-sun-medium-playful__fx-ray-2" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(135 12 12)"><path className="la-sun-medium-playful__fx-ray-3" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(180 12 12)"><path className="la-sun-medium-playful__fx-ray-4" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(225 12 12)"><path className="la-sun-medium-playful__fx-ray-3" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(270 12 12)"><path className="la-sun-medium-playful__fx-ray-2" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(315 12 12)"><path className="la-sun-medium-playful__fx-ray-1" pathLength={5} d="M12 1v5" /></g>
    </svg>
  )
}

export default SunMediumPlayfulIcon
