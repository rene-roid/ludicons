import type { SVGProps } from 'react'

export interface MountainIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// To the summit: the route climbs the mountain in one long hairpin, and the moment it reaches the top a flag is
// planted on the peak and unfurls. Then the flag is lowered and the trail runs out behind it (the flag stands
// above the frame on purpose).
const css = `
.la-mountain { overflow: visible; }
.la-mountain .la-mountain__fx-trail { opacity: 0; }
.la-mountain .la-mountain__fx-pole { opacity: 0; transform-box: view-box; transform-origin: 8px 3px; }
.la-mountain .la-mountain__fx-cloth { opacity: 0; transform-box: view-box; transform-origin: 8px -2px; }
.la-mountain:hover .la-mountain__rock, .la-mountain.la-on .la-mountain__rock { animation: la-mountain-rock 1.3s both; }
.la-mountain:hover .la-mountain__fx-trail, .la-mountain.la-on .la-mountain__fx-trail { animation: la-mountain-fx-trail 1.3s both; }
.la-mountain:hover .la-mountain__fx-pole, .la-mountain.la-on .la-mountain__fx-pole { animation: la-mountain-fx-pole 1.3s both; }
.la-mountain:hover .la-mountain__fx-cloth, .la-mountain.la-on .la-mountain__fx-cloth { animation: la-mountain-fx-cloth 1.3s both; }
@keyframes la-mountain-rock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  46.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.77% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.08% { transform: none; }
  100% { transform: none; }
}
@keyframes la-mountain-fx-trail {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  3.08% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.54% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  73.85% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.62% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  94.69% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .98; }
}
@keyframes la-mountain-fx-pole {
  0% { opacity: 0; transform: translate(0px, -2.5px); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translate(0px, -2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.92% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.23% { opacity: 1; transform: scaleY(.15); animation-timing-function: steps(1, end); }
  89.31% { opacity: 0; transform: translate(0px, -2.5px); }
  100% { opacity: 0; transform: translate(0px, -2.5px); }
}
@keyframes la-mountain-fx-cloth {
  0% { opacity: 0; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  46.92% { opacity: 1; transform: scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.46% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.31% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: scaleX(.1); animation-timing-function: steps(1, end); }
  80.08% { opacity: 0; transform: scaleX(.1); }
  100% { opacity: 0; transform: scaleX(.1); }
}
@media (prefers-reduced-motion: reduce) { .la-mountain .la-mountain__rock, .la-mountain .la-mountain__fx-trail, .la-mountain .la-mountain__fx-pole, .la-mountain .la-mountain__fx-cloth { animation: none !important; } }
`

export function MountainIcon({ size = 24, animate, className, ...props }: MountainIconProps) {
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
      className={`la-mountain${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mountain__rock">
        <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
        <path className="la-mountain__fx-trail" pathLength={1} d="M18 17.3H8.8a2 2 0 0 1 0-4.1Q9.8 12.8 8.4 10.7" />
        {/* the flag stands on the rounded summit (9, 2) */}
        <g transform="translate(1 -1)">
          <path className="la-mountain__fx-pole" d="M8 3V-6" />
          <path className="la-mountain__fx-cloth" fill="currentColor" strokeWidth={1.4} d="M8.6-6 15-3.3 8.6-.6z" />
        </g>
      </g>
    </svg>
  )
}

export default MountainIcon
