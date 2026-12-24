import type { SVGProps } from 'react'

export interface ThermometerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fever: the mercury climbs in three surges right to the top, and as it hits the end the tube bulges up like a cartoon
// thermometer about to burst, throwing off heat; then it cools and the mercury drops all the way back into the bulb.
const css = `
.la-thermometer .la-thermometer__fx-bulb, .la-thermometer .la-thermometer__fx-mercury, .la-thermometer .la-thermometer__fx-bulge, .la-thermometer .la-thermometer__fx-heat { opacity: 0; }
.la-thermometer:hover .la-thermometer__fx-bulb, .la-thermometer.la-on .la-thermometer__fx-bulb { animation: la-thermometer-bulb 1.2s both; }
.la-thermometer:hover .la-thermometer__fx-mercury, .la-thermometer.la-on .la-thermometer__fx-mercury { animation: la-thermometer-mercury 1.2s both; }
.la-thermometer:hover .la-thermometer__fx-bulge, .la-thermometer.la-on .la-thermometer__fx-bulge { animation: la-thermometer-bulge 1.2s both; }
.la-thermometer:hover .la-thermometer__fx-heat, .la-thermometer.la-on .la-thermometer__fx-heat { animation: la-thermometer-heat 1.2s both; }
@keyframes la-thermometer-bulb {
  0% { opacity: 0; r: .5px; animation-timing-function: steps(1, end); }
  1.7% { opacity: 1; r: .5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; r: 3.6px; animation-timing-function: steps(1, end); }
  85.8% { opacity: 1; r: 3.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.3% { opacity: 0; r: .5px; }
  100% { opacity: 0; r: .5px; }
}
@keyframes la-thermometer-mercury {
  0% { opacity: 0; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.8% { opacity: 1; stroke-dasharray: 34 300; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-dasharray: 34 300; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.8% { opacity: 1; stroke-dasharray: 66 300; animation-timing-function: steps(1, end); }
  40% { opacity: 1; stroke-dasharray: 66 300; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: steps(1, end); }
  70.8% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.6% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  86.7% { opacity: 0; stroke-dasharray: 1 300; }
  100% { opacity: 0; stroke-dasharray: 1 300; }
}
@keyframes la-thermometer-bulge {
  0% { opacity: 0; r: 2.6px; animation-timing-function: steps(1, end); }
  45.8% { opacity: 1; r: 2.6px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.2% { opacity: 1; r: 4.8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.2% { opacity: 1; r: 4.3px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65% { opacity: 1; r: 4.8px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.2% { opacity: 1; r: 4.4px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70.8% { opacity: 1; r: 4.8px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.3% { opacity: 0; r: 2.6px; }
  100% { opacity: 0; r: 2.6px; }
}
@keyframes la-thermometer-heat {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  51.7% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  68.3% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75.8% { opacity: 1;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; animation-timing-function: steps(1, end); }
  75.9% { opacity: 0;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; }
  100% { opacity: 0;stroke-dasharray: 0.1 60; stroke-dashoffset: -0.95; }
}
@media (prefers-reduced-motion: reduce) { .la-thermometer .la-thermometer__fx-bulb, .la-thermometer .la-thermometer__fx-mercury, .la-thermometer .la-thermometer__fx-bulge, .la-thermometer .la-thermometer__fx-heat { animation: none !important; } }
`

export function ThermometerIcon({ size = 24, animate, className, ...props }: ThermometerIconProps) {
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
      className={`la-thermometer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0" />
      <circle className="la-thermometer__fx-bulb" cx="12" cy="18" r="3.6" fill="currentColor" stroke="none" />
      <path className="la-thermometer__fx-mercury" pathLength={100} strokeLinecap="butt" strokeWidth={2.6} d="M12 16V3.6" />
      <circle className="la-thermometer__fx-bulge" cx="12" cy="6" r="4.8" fill="currentColor" stroke="none" />
      <path className="la-thermometer__fx-heat" pathLength={1} d="M19 6h2.5" />
      <path className="la-thermometer__fx-heat" pathLength={1} d="M18.1 2.7l1.7-1.2" />
      <path className="la-thermometer__fx-heat" pathLength={1} d="M18.1 9.3l1.7 1.2" />
      <path className="la-thermometer__fx-heat" pathLength={1} d="M5 6H2.5" />
      <path className="la-thermometer__fx-heat" pathLength={1} d="M5.9 2.7L4.2 1.5" />
      <path className="la-thermometer__fx-heat" pathLength={1} d="M5.9 9.3l-1.7 1.2" />
    </svg>
  )
}

export default ThermometerIcon
