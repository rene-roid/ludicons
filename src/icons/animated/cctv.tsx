import { type SVGProps } from 'react'

export interface CctvIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Watching: the camera looks up, sweeps slowly down across the scene on its arm with its light pulsing twice, and goes
// back to its post.
const css = `
.la-cctv .la-cctv__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv:hover .la-cctv__cam, .la-cctv.la-on .la-cctv__cam { animation: la-cctv-cam 1.1s both; }
.la-cctv:hover .la-cctv__light, .la-cctv.la-on .la-cctv__light { animation: la-cctv-light 1.1s both; }
@keyframes la-cctv-cam {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.09% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.45% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.45%, 100% { transform: none; }
}
@keyframes la-cctv-light {
  0%, 10.91% { stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.55% { stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.18% { stroke-width: 2.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.82%, 63.64% { stroke-width: 4; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.55%, 100% { stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv .la-cctv__cam, .la-cctv .la-cctv__light { animation: none !important; } }
`

export function CctvIcon({ size = 24, animate, className, ...props }: CctvIconProps) {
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
      className={`la-cctv${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cctv__cam">
        <path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" />
        <path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
        <path className="la-cctv__light" d="M7 9h.01" />
      </g>
      <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" />
      <path d="M2 21v-4" />
    </svg>
  )
}

export default CctvIcon
