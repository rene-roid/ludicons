import { type SVGProps } from 'react'

export interface UtilityPoleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power on the line: ink climbs the pole, forks up both braces, runs out along the crossarm to its ends and swells
// the insulators, then follows the same way out.
const css = `
.la-utility-pole .la-utility-pole__fx-pole, .la-utility-pole .la-utility-pole__fx-brace-a, .la-utility-pole .la-utility-pole__fx-brace-b, .la-utility-pole .la-utility-pole__fx-arm-a, .la-utility-pole .la-utility-pole__fx-arm-b { opacity: 0; }
.la-utility-pole:hover .la-utility-pole__fx-pole, .la-utility-pole.la-on .la-utility-pole__fx-pole { animation: la-utility-pole-fx-pole 1s both; }
.la-utility-pole:hover .la-utility-pole__fx-brace-a, .la-utility-pole.la-on .la-utility-pole__fx-brace-a, .la-utility-pole:hover .la-utility-pole__fx-brace-b, .la-utility-pole.la-on .la-utility-pole__fx-brace-b { animation: la-utility-pole-fx-brace-a 1s both; }
.la-utility-pole:hover .la-utility-pole__fx-arm-a, .la-utility-pole.la-on .la-utility-pole__fx-arm-a, .la-utility-pole:hover .la-utility-pole__fx-arm-b, .la-utility-pole.la-on .la-utility-pole__fx-arm-b { animation: la-utility-pole-fx-arm-a 1s both; }
.la-utility-pole:hover .la-utility-pole__in-a, .la-utility-pole.la-on .la-utility-pole__in-a, .la-utility-pole:hover .la-utility-pole__in-b, .la-utility-pole.la-on .la-utility-pole__in-b { animation: la-utility-pole-in-a 1s both; }
.la-utility-pole:hover .la-utility-pole__out-a, .la-utility-pole.la-on .la-utility-pole__out-a, .la-utility-pole:hover .la-utility-pole__out-b, .la-utility-pole.la-on .la-utility-pole__out-b { animation: la-utility-pole-out-a 1s both; }
@keyframes la-utility-pole-fx-pole {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  1.2% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30%, 38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; }
}
@keyframes la-utility-pole-fx-brace-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 47% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; }
}
@keyframes la-utility-pole-fx-arm-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47%, 56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; animation-timing-function: steps(1, end); }
  86.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.04; }
}
@keyframes la-utility-pole-in-a {
  0%, 30% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41%, 60% { stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.2%, 100% { stroke-width: 2px; }
}
@keyframes la-utility-pole-out-a {
  0%, 39% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 60% { stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.8%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-utility-pole .la-utility-pole__fx-pole, .la-utility-pole .la-utility-pole__fx-brace-a, .la-utility-pole .la-utility-pole__fx-brace-b, .la-utility-pole .la-utility-pole__fx-arm-a, .la-utility-pole .la-utility-pole__fx-arm-b, .la-utility-pole .la-utility-pole__in-a, .la-utility-pole .la-utility-pole__in-b, .la-utility-pole .la-utility-pole__out-a, .la-utility-pole .la-utility-pole__out-b { animation: none !important; } }
`

export function UtilityPoleIcon({ size = 24, animate, className, ...props }: UtilityPoleIconProps) {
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
      className={`la-utility-pole${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2v20" />
      <path d="M2 5h20" />
      <path d="m19 5-7 7-7-7" />
      <path className="la-utility-pole__out-a" d="M3 3v2" />
      <path className="la-utility-pole__in-a" d="M7 3v2" />
      <path className="la-utility-pole__in-b" d="M17 3v2" />
      <path className="la-utility-pole__out-b" d="M21 3v2" />
      <g strokeWidth={3.6}>
        <path className="la-utility-pole__fx-pole" pathLength={1} d="M12 21.2V2.8" />
        <path className="la-utility-pole__fx-brace-a" pathLength={1} d="M12 12 5 5" />
        <path className="la-utility-pole__fx-brace-b" pathLength={1} d="m12 12 7-7" />
        <path className="la-utility-pole__fx-arm-a" pathLength={1} d="M12 5H2.8" />
        <path className="la-utility-pole__fx-arm-b" pathLength={1} d="M12 5h9.2" />
      </g>
    </svg>
  )
}

export default UtilityPoleIcon
