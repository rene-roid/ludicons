import type { SVGProps } from 'react'

export interface AmphoraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-amphora { overflow: visible; }
.la-amphora__lid { transform-box: fill-box; transform-origin: center; }
.la-amphora__fx-puff-l, .la-amphora__fx-puff-r { opacity: 0; }
.la-amphora:hover .la-amphora__left, .la-amphora.la-on .la-amphora__left { animation: la-amphora-squeeze-l .95s ease-in-out both; }
.la-amphora:hover .la-amphora__right, .la-amphora.la-on .la-amphora__right { animation: la-amphora-squeeze-r .95s ease-in-out both; }
.la-amphora:hover .la-amphora__lid, .la-amphora.la-on .la-amphora__lid { animation: la-amphora-pop .95s both; }
.la-amphora:hover .la-amphora__fx-puff-l, .la-amphora.la-on .la-amphora__fx-puff-l { animation: la-amphora-puff .95s ease-out both; }
.la-amphora:hover .la-amphora__fx-puff-r, .la-amphora.la-on .la-amphora__fx-puff-r { animation: la-amphora-puff .95s .04s ease-out both; }
@keyframes la-amphora-squeeze-l {
  0% { transform: none; }
  22% { transform: translateX(.7px); }
  30% { transform: translateX(.7px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  56%, 100% { transform: none; }
}
@keyframes la-amphora-squeeze-r {
  0% { transform: none; }
  22% { transform: translateX(-.7px); }
  30% { transform: translateX(-.7px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  56%, 100% { transform: none; }
}
@keyframes la-amphora-pop {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(-3.5px) rotate(-12deg); }
  50% { transform: translateY(-3.8px) rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66%, 100% { transform: none; }
}
@keyframes la-amphora-puff {
  0%, 26% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  36% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  60%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-amphora .la-amphora__left, .la-amphora .la-amphora__right, .la-amphora .la-amphora__lid, .la-amphora .la-amphora__fx-puff-l, .la-amphora .la-amphora__fx-puff-r { animation: none !important; } }
`

export function AmphoraIcon({ size = 24, animate, className, ...props }: AmphoraIconProps) {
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
      className={`la-amphora${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-amphora__left">
        <path d="M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8" />
        <path d="M10 5H8a2 2 0 0 0 0 4h.68" />
      </g>
      <g className="la-amphora__right">
        <path d="M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8" />
        <path d="M14 5h2a2 2 0 0 1 0 4h-.68" />
      </g>
      <path d="M18 22H6" />
      <path className="la-amphora__lid" d="M9 2h6" />
      {/* air escaping from the mouth: only exists while the lid is off */}
      <path className="la-amphora__fx-puff-l" pathLength={1} strokeWidth={1.5} d="M10.5 1.5c-.5-1-1.5-1.3-2.6-1.4" />
      <path className="la-amphora__fx-puff-r" pathLength={1} strokeWidth={1.5} d="M13.5 1.5c.5-1 1.5-1.3 2.6-1.4" />
    </svg>
  )
}

export default AmphoraIcon
