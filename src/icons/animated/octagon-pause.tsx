import type { SVGProps } from 'react'

export interface OctagonPauseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running, then paused: the two bars pump against each other like pedals and rock the sign round on its bolt, one way and
// then the other, until both bars stop dead level and the sign stops with them.
const css = `
.la-octagon-pause .la-octagon-pause__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-octagon-pause:hover .la-octagon-pause__sign, .la-octagon-pause.la-on .la-octagon-pause__sign { animation: la-octagon-pause-rock 1s both; }
.la-octagon-pause:hover .la-octagon-pause__left, .la-octagon-pause.la-on .la-octagon-pause__left { animation: la-octagon-pause-left 1s both; }
.la-octagon-pause:hover .la-octagon-pause__right, .la-octagon-pause.la-on .la-octagon-pause__right { animation: la-octagon-pause-right 1s both; }
@keyframes la-octagon-pause-rock {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: rotate(24deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: rotate(-24deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  80%, 100% { transform: none; }
}
@keyframes la-octagon-pause-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: translateY(3px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  80%, 100% { transform: none; }
}
@keyframes la-octagon-pause-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: translateY(3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  80%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-octagon-pause .la-octagon-pause__sign, .la-octagon-pause .la-octagon-pause__left, .la-octagon-pause .la-octagon-pause__right { animation: none !important; } }
`

export function OctagonPauseIcon({ size = 24, animate, className, ...props }: OctagonPauseIconProps) {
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
      className={`la-octagon-pause${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-octagon-pause__sign">
        <path className="la-octagon-pause__left" d="M10 15V9" />
        <path className="la-octagon-pause__right" d="M14 15V9" />
        <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" />
      </g>
    </svg>
  )
}

export default OctagonPauseIcon
