import { type SVGProps } from 'react'

export interface ThermometerSunIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A hot day: the sun lights up and its rays reach out three times, and each time the mercury climbs another step
// until it is full to the top; then the light goes out of the sun and it sinks back into the bulb.
const css = `
.la-thermometer-sun .la-thermometer-sun__fx-glow, .la-thermometer-sun .la-thermometer-sun__fx-ray, .la-thermometer-sun .la-thermometer-sun__fx-bulb, .la-thermometer-sun .la-thermometer-sun__fx-mercury { opacity: 0; }
.la-thermometer-sun .la-thermometer-sun__fx-bulb { transform-box: view-box; transform-origin: 18px 18px; }
.la-thermometer-sun .la-thermometer-sun__fx-glow { transform-box: view-box; transform-origin: 8.4px 12px; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-glow, .la-thermometer-sun.la-on .la-thermometer-sun__fx-glow { animation: la-thermometer-sun-glow 1.1s both; }
.la-thermometer-sun:hover .la-thermometer-sun__rays, .la-thermometer-sun.la-on .la-thermometer-sun__rays { animation: la-thermometer-sun-rays 1.1s both; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-ray, .la-thermometer-sun.la-on .la-thermometer-sun__fx-ray { animation: la-thermometer-sun-ray 1.1s both; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-bulb, .la-thermometer-sun.la-on .la-thermometer-sun__fx-bulb { animation: la-thermometer-sun-bulb 1.1s both; }
.la-thermometer-sun:hover .la-thermometer-sun__fx-mercury, .la-thermometer-sun.la-on .la-thermometer-sun__fx-mercury { animation: la-thermometer-sun-mercury 1.1s both; }
@keyframes la-thermometer-sun-glow {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  15.45%, 63.64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.36% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  86.45%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-thermometer-sun-rays {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  96.36%, 100% { opacity: 1; }
}
@keyframes la-thermometer-sun-ray {
  0%, 7.27% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17.27% { opacity: 1; stroke-dasharray: 3.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.36% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  35.45% { opacity: 1; stroke-dasharray: 3.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  44.55% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54.55%, 61.82% { opacity: 1; stroke-dasharray: 3.6 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.36% { opacity: 1; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; animation-timing-function: steps(1, end); }
  96.36%, 100% { opacity: 0; stroke-dasharray: 2 60; stroke-dashoffset: -1.01; }
}
@keyframes la-thermometer-sun-bulb {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  11.82%, 81.82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  96.45%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-thermometer-sun-mercury {
  0% { opacity: 0; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  8.18% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.82%, 26.36% { opacity: 1; stroke-dasharray: 34 300; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  39.09%, 43.64% { opacity: 1; stroke-dasharray: 66 300; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56.36%, 63.64% { opacity: 1; stroke-dasharray: 100 300; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.09% { opacity: 1; stroke-dasharray: 1 300; animation-timing-function: steps(1, end); }
  89.18%, 100% { opacity: 0; stroke-dasharray: 1 300; }
}
@media (prefers-reduced-motion: reduce) { .la-thermometer-sun .la-thermometer-sun__fx-glow, .la-thermometer-sun .la-thermometer-sun__rays, .la-thermometer-sun .la-thermometer-sun__fx-ray, .la-thermometer-sun .la-thermometer-sun__fx-bulb, .la-thermometer-sun .la-thermometer-sun__fx-mercury { animation: none !important; } }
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
      <g transform="rotate(-45 12 12)">
        <path className="la-thermometer-sun__fx-ray" pathLength={5} d="M12 1v5" />
      </g>
      <g transform="rotate(-90 12 12)">
        <path className="la-thermometer-sun__fx-ray" pathLength={5} d="M12 1v5" />
      </g>
      <g transform="rotate(-135 12 12)">
        <path className="la-thermometer-sun__fx-ray" pathLength={5} d="M12 1v5" />
      </g>
      <path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />
      <circle className="la-thermometer-sun__fx-bulb" cx="18" cy="18" r="3.6" fill="currentColor" stroke="none" />
      <path className="la-thermometer-sun__fx-mercury" pathLength={100} strokeLinecap="butt" strokeWidth={2.6} d="M18 16V3.6" />
    </svg>
  )
}

export default ThermometerSunIcon
