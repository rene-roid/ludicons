import type { SVGProps } from 'react'

export interface CableIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Live wire: the upper plug lights up, two fat bulges of current run down the cable and through its loops, and the
// plug at the other end lights up and swells as each one arrives.
const css = `
.la-cable .la-cable__fx-a, .la-cable .la-cable__fx-b, .la-cable .la-cable__fx-bulge-1, .la-cable .la-cable__fx-bulge-2 { opacity: 0; }
.la-cable .la-cable__fx-a, .la-cable .la-cable__fx-b { transform-box: fill-box; transform-origin: center; }
.la-cable:hover .la-cable__fx-a, .la-cable.la-on .la-cable__fx-a { animation: la-cable-a 1.2s both; }
.la-cable:hover .la-cable__fx-b, .la-cable.la-on .la-cable__fx-b { animation: la-cable-b 1.2s both; }
.la-cable:hover .la-cable__fx-bulge-1, .la-cable.la-on .la-cable__fx-bulge-1 { animation: la-cable-bulge-1 1.2s both; }
.la-cable:hover .la-cable__fx-bulge-2, .la-cable.la-on .la-cable__fx-bulge-2 { animation: la-cable-bulge-2 1.2s both; }
@keyframes la-cable-a {
  0% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  4% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11% { opacity:1; transform:scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.9% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  22% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  38% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { opacity:1; transform:scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.9% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  55% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:none; }
}
@keyframes la-cable-b {
  0% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  44% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity:1; transform:scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.9% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  59% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  78% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84%, 87% { opacity:1; transform:scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.9% { opacity:1; transform:none; animation-timing-function: steps(1, end); }
  96% { opacity:0; transform:none; animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:none; }
}
@keyframes la-cable-bulge-1 {
  0% { opacity:0; stroke-dashoffset:-.96; animation-timing-function: steps(1, end); }
  10% { opacity:1; stroke-dashoffset:-.96; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  43.9% { opacity:1; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  44% { opacity:0; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  100% { opacity:0; stroke-dashoffset:0; }
}
@keyframes la-cable-bulge-2 {
  0% { opacity:0; stroke-dashoffset:-.96; animation-timing-function: steps(1, end); }
  44% { opacity:1; stroke-dashoffset:-.96; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  77.9% { opacity:1; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  78% { opacity:0; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  100% { opacity:0; stroke-dashoffset:0; }
}
@media (prefers-reduced-motion: reduce) { .la-cable .la-cable__fx-a, .la-cable .la-cable__fx-b, .la-cable .la-cable__fx-bulge-1, .la-cable .la-cable__fx-bulge-2 { animation: none !important; } }
`

export function CableIcon({ size = 24, animate, className, ...props }: CableIconProps) {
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
      className={`la-cable${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
      <path d="M17 21v-2" />
      <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <path d="M21 21v-2" />
      <path d="M3 5V3" />
      <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
      <path d="M7 5V3" />
      {/* the current, and the two plugs lit up solid */}
      <path className="la-cable__fx-bulge-1" pathLength={1} strokeWidth={5} strokeDasharray=".04 2" d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <path className="la-cable__fx-bulge-2" pathLength={1} strokeWidth={5} strokeDasharray=".04 2" d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
      <path className="la-cable__fx-a" fill="currentColor" d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
      <path className="la-cable__fx-b" fill="currentColor" d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
    </svg>
  )
}

export default CableIcon
