import { useId, type SVGProps } from 'react'

export interface CctvIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Recording: the camera looks up and switches on, its body solid with a white record light, sweeps down across
// the scene on its arm with the light blinking, and goes back to its post.
const css = `
.la-cctv .la-cctv__cam { transform-box: view-box; transform-origin: 9px 15px; }
.la-cctv .la-cctv__fx-ink { opacity: 0; }
.la-cctv:hover .la-cctv__cam, .la-cctv.la-on .la-cctv__cam { animation: la-cctv-pan 1.05s both; }
.la-cctv:hover .la-cctv__fx-ink, .la-cctv.la-on .la-cctv__fx-ink { animation: la-cctv-on 1.05s both; }
.la-cctv:hover .la-cctv__lamp, .la-cctv.la-on .la-cctv__lamp { animation: la-cctv-lamp 1.05s both; }
.la-cctv:hover .la-cctv__dot, .la-cctv.la-on .la-cctv__dot { animation: la-cctv-dot 1.05s both; }
@keyframes la-cctv-pan {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 26.67% { transform: rotate(-11deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  66.67%, 72.38% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@keyframes la-cctv-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.1% { opacity: 1; animation-timing-function: steps(1, end); }
  75.24%, 100% { opacity: 0; }
}
@keyframes la-cctv-lamp {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  33.33% { opacity: 0; animation-timing-function: steps(1, end); }
  42.86% { opacity: 1; animation-timing-function: steps(1, end); }
  52.38% { opacity: 0; animation-timing-function: steps(1, end); }
  61.9%, 100% { opacity: 1; }
}
@keyframes la-cctv-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; animation-timing-function: steps(1, end); }
  75.24%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-cctv .la-cctv__cam, .la-cctv .la-cctv__fx-ink, .la-cctv .la-cctv__lamp, .la-cctv .la-cctv__dot { animation: none !important; } }
`

export function CctvIcon({ size = 24, animate, className, ...props }: CctvIconProps) {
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
      className={`la-cctv${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-cctv-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-cctv__lamp" stroke="#000" strokeWidth={3} d="M7.2 9.1h.01" />
        </mask>
      </defs>
      <g className="la-cctv__cam">
        <path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" />
        <path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
        <path className="la-cctv__dot" d="M7 9h.01" />
        <g mask={`url(#la-cctv-ink-${uid})`}>
          <path className="la-cctv__fx-ink" fill="currentColor" d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" />
        </g>
      </g>
      <path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" />
      <path d="M2 21v-4" />
    </svg>
  )
}

export default CctvIcon
