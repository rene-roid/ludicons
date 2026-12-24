import { type SVGProps } from 'react'

export interface MagnetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Switched on: the two poles fill with ink and the lines of the field are drawn in towards them, one after the other,
// until the pull is gone and the poles empty.
const css = `
.la-magnet .la-magnet__fx-pole, .la-magnet .la-magnet__fx-wave-a, .la-magnet .la-magnet__fx-wave-b { opacity: 0; }
.la-magnet:hover .la-magnet__fx-pole, .la-magnet.la-on .la-magnet__fx-pole { animation: la-magnet-pole 1.05s both; }
.la-magnet:hover .la-magnet__fx-wave-a, .la-magnet.la-on .la-magnet__fx-wave-a { animation: la-magnet-wave-a 1.05s both; }
.la-magnet:hover .la-magnet__fx-wave-b, .la-magnet.la-on .la-magnet__fx-wave-b { animation: la-magnet-wave-b 1.05s both; }
@keyframes la-magnet-pole {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  0.95% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.05%, 68.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  93.43%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
}
@keyframes la-magnet-wave-a {
  0% { opacity: 0; transform: none; stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; animation-timing-function: steps(1, end); }
  11.43% { opacity: 1; transform: none; stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; animation-timing-function: linear; }
  21.9% { opacity: 1; transform: translate(.65px, -.65px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  32.38% { opacity: 1; transform: translate(1.35px, -1.35px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  41.9% { opacity: 1; transform: translate(2px, -2px); stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; animation-timing-function: steps(1, end); }
  42%, 100% { opacity: 0; transform: translate(2px, -2px); stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; }
}
@keyframes la-magnet-wave-b {
  0% { opacity: 0; transform: none; stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; animation-timing-function: steps(1, end); }
  42.86% { opacity: 1; transform: none; stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; animation-timing-function: linear; }
  53.33% { opacity: 1; transform: translate(.65px, -.65px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  63.81% { opacity: 1; transform: translate(1.35px, -1.35px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  73.33% { opacity: 1; transform: translate(2px, -2px); stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; animation-timing-function: steps(1, end); }
  73.43%, 100% { opacity: 0; transform: translate(2px, -2px); stroke-dasharray: .05 2.1; stroke-dashoffset: -.475; }
}
@media (prefers-reduced-motion: reduce) { .la-magnet .la-magnet__fx-pole, .la-magnet .la-magnet__fx-wave-a, .la-magnet .la-magnet__fx-wave-b { animation: none !important; } }
`

export function MagnetIcon({ size = 24, animate, className, ...props }: MagnetIconProps) {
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
      className={`la-magnet${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-magnet__fx-pole" pathLength={1} strokeWidth={4.4} strokeLinecap="butt" d="M7 10l-2.65 2.65" />
      <path className="la-magnet__fx-pole" pathLength={1} strokeWidth={4.4} strokeLinecap="butt" d="M14 17l-2.65 2.65" />
      <path d="m12 15 4 4" />
      <path d="M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z" />
      <path d="m5 8 4 4" />
      <path className="la-magnet__fx-wave-a" pathLength={1} d="M1.69 18.39A7.4 7.4 0 0 0 5.61 22.31" />
      <path className="la-magnet__fx-wave-b" pathLength={1} d="M1.69 18.39A7.4 7.4 0 0 0 5.61 22.31" />
    </svg>
  )
}

export default MagnetIcon
