import type { SVGProps } from 'react'

export interface ThermometerSunIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A heatwave: the sun glows solid and beats down in three hot pulses, its rays flaring out, and with every pulse the mercury
// leaps another third up the tube until it is full to the top; then the sun cools off and it drops back into the bulb.
const css = `
.la-thermometer-sun .la-thermometer-sun__fx-glow, .la-thermometer-sun .la-thermometer-sun__fx-ray, .la-thermometer-sun .la-thermometer-sun__fx-bulb, .la-thermometer-sun .la-thermometer-sun__fx-mercury { opacity: 0; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-glow, .la-thermometer-sun.la-on .la-thermometer-sun__fx-glow { animation: la-thermometer-sun-glow 1.25s both; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-ray, .la-thermometer-sun.la-on .la-thermometer-sun__fx-ray { animation: la-thermometer-sun-ray 1.25s both; }
.la-thermometer-sun:hover .la-thermometer-sun__rays, .la-thermometer-sun.la-on .la-thermometer-sun__rays { animation: la-thermometer-sun-rays 1.25s both; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-bulb, .la-thermometer-sun.la-on .la-thermometer-sun__fx-bulb { animation: la-thermometer-sun-bulb 1.25s both; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-mercury, .la-thermometer-sun.la-on .la-thermometer-sun__fx-mercury { animation: la-thermometer-sun-mercury 1.25s both; }
@keyframes la-thermometer-sun-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8% { opacity: 1; animation-timing-function: steps(1, end); }
  70.4% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-thermometer-sun-ray {
  0% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  8% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2% { opacity: 1; stroke-dasharray: 3.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.2% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  26.4% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.6% { opacity: 1; stroke-dasharray: 3.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.6% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52% { opacity: 1; stroke-dasharray: 3.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  98.4% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
  100% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
}
@keyframes la-thermometer-sun-rays {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  98.4% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-thermometer-sun-bulb {
  0% { opacity: 0; r: .5px; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; r: .5px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { opacity: 1; r: 3.6px; animation-timing-function: steps(1, end); }
  84.8% { opacity: 1; r: 3.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.9% { opacity: 1; r: .5px; animation-timing-function: steps(1, end); }
  92% { opacity: 0; r: .5px; }
  100% { opacity: 0; r: .5px; }
}
@keyframes la-thermometer-sun-mercury {
  0% { opacity: 0; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  8% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; stroke-dasharray: 34 300; animation-timing-function: steps(1, end); }
  26.4% { opacity: 1; stroke-dasharray: 34 300; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.4% { opacity: 1; stroke-dasharray: 68 300; animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; stroke-dasharray: 68 300; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.8% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: steps(1, end); }
  70.4% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.5% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  85.6% { opacity: 0; stroke-dasharray: 1 300; }
  100% { opacity: 0; stroke-dasharray: 1 300; }
}
@media (prefers-reduced-motion: reduce) { .la-thermometer-sun .la-thermometer-sun__fx-glow, .la-thermometer-sun .la-thermometer-sun__fx-ray, .la-thermometer-sun .la-thermometer-sun__rays, .la-thermometer-sun .la-thermometer-sun__fx-bulb, .la-thermometer-sun .la-thermometer-sun__fx-mercury { animation: none !important; } }
`

export function ThermometerSunIcon({ size = 24, animate, className, ...props }: ThermometerSunIconProps) {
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
      className={`la-thermometer-sun${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-thermometer-sun__fx-glow" fill="currentColor" d="M12 8a4 4 0 0 0-1.645 7.647L12 14.5Z" />
      <path d="M12 8a4 4 0 0 0-1.645 7.647" />
      <g className="la-thermometer-sun__rays">
        <path d="M12 2v2" />
        <path d="M2 12h2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m6.34 17.66-1.41 1.41" />
      </g>
      <path className="la-thermometer-sun__fx-ray" pathLength={5} d="M12 1v5" />
      <g transform="rotate(-45 12 12)"><path className="la-thermometer-sun__fx-ray" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(-90 12 12)"><path className="la-thermometer-sun__fx-ray" pathLength={5} d="M12 1v5" /></g>
      <g transform="rotate(-135 12 12)"><path className="la-thermometer-sun__fx-ray" pathLength={5} d="M12 1v5" /></g>
      <path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />
      <circle className="la-thermometer-sun__fx-bulb" cx="18" cy="18" r="3.6" fill="currentColor" stroke="none" />
      <path className="la-thermometer-sun__fx-mercury" pathLength={100} strokeLinecap="butt" strokeWidth={2.6} d="M18 16V3.6" />
    </svg>
  )
}

export default ThermometerSunIcon
