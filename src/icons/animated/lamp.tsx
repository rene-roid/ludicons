import { useId } from 'react'
import type { SVGProps } from 'react'

export interface LampIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pull chain: a little chain drops out from under the shade, is tugged, and the lamp lights up, its shade glowing
// solid and rays shooting out all round; a second tug and it is off.
const css = `
.la-lamp .la-lamp__fx-chain, .la-lamp .la-lamp__fx-glow, .la-lamp .la-lamp__fx-ray { opacity: 0; }
.la-lamp:hover .la-lamp__fx-chain, .la-lamp.la-on .la-lamp__fx-chain { animation: la-lamp-chain 1.3s both; }
.la-lamp:hover .la-lamp__fx-glow, .la-lamp.la-on .la-lamp__fx-glow { animation: la-lamp-glow 1.3s both; }
.la-lamp:hover .la-lamp__fx-ray, .la-lamp.la-on .la-lamp__fx-ray { animation: la-lamp-ray 1.3s both; }
@keyframes la-lamp-chain {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { opacity: 1; transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { opacity: 1; transform: none; animation-timing-function: linear; }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73% { opacity: 1; transform: translateY(2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: translateY(-5px); }
}
@keyframes la-lamp-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; animation-timing-function: steps(1, end); }
  73%, 100% { opacity: 0; }
}
@keyframes la-lamp-ray {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  66% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  73.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lamp .la-lamp__fx-chain, .la-lamp .la-lamp__fx-glow, .la-lamp .la-lamp__fx-ray { animation: none !important; } }
`

export function LampIcon({ size = 24, animate, className, ...props }: LampIconProps) {
  const id = `la-lamp-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-lamp${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-under`}><rect x="14" y="12.8" width="8" height="11" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-under)`}>
        <g className="la-lamp__fx-chain">
          <path className="la-lamp__fx-chain-link" strokeWidth={1.3} d="M18 8v6" />
          <circle className="la-lamp__fx-chain-bead" cx="18" cy="15" r="1.4" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M12 12v6" />
      <path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z" />
      <path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
      <path className="la-lamp__fx-glow" fill="currentColor" d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z" />
      <path className="la-lamp__fx-ray" pathLength={1} d="M4.4 2.9 2.6 1.4" />
      <path className="la-lamp__fx-ray" pathLength={1} d="M2.6 7.2.9 6.6" />
      <path className="la-lamp__fx-ray" pathLength={1} d="M3.4 14.9 1.7 16.6" />
      <path className="la-lamp__fx-ray" pathLength={1} d="M19.6 2.9 21.4 1.4" />
      <path className="la-lamp__fx-ray" pathLength={1} d="M21.4 7.2 23.1 6.6" />
      <path className="la-lamp__fx-ray" pathLength={1} d="M20.9 14.9 22.4 16.6" />
    </svg>
  )
}

export default LampIcon
