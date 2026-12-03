import type { SVGProps } from 'react'

export interface AmphoraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-amphora { overflow: visible; }
.la-amphora__lid { transform-box: fill-box; transform-origin: center; }
.la-amphora:hover .la-amphora__left, .la-amphora.la-on .la-amphora__left { animation: la-amphora-squeeze-l 1s ease-in-out both; }
.la-amphora:hover .la-amphora__right, .la-amphora.la-on .la-amphora__right { animation: la-amphora-squeeze-r 1s ease-in-out both; }
.la-amphora:hover .la-amphora__lid, .la-amphora.la-on .la-amphora__lid { animation: la-amphora-pop 1s both; }
@keyframes la-amphora-squeeze-l {
  0%, 100% { transform: none; }
  22%, 34% { transform: translateX(1px); }
  48% { transform: translateX(-.5px); }
  64% { transform: translateX(.2px); }
  80% { transform: none; }
}
@keyframes la-amphora-squeeze-r {
  0%, 100% { transform: none; }
  22%, 34% { transform: translateX(-1px); }
  48% { transform: translateX(.5px); }
  64% { transform: translateX(-.2px); }
  80% { transform: none; }
}
@keyframes la-amphora-pop {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  48% { transform: translateY(-4.5px) rotate(-200deg); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  68% { transform: rotate(-360deg); animation-timing-function: ease-out; }
  78% { transform: translateY(-.8px) rotate(-360deg); animation-timing-function: ease-in; }
  88%, 100% { transform: rotate(-360deg); }
}
@media (prefers-reduced-motion: reduce) { .la-amphora .la-amphora__left, .la-amphora .la-amphora__right, .la-amphora .la-amphora__lid { animation: none !important; } }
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
    </svg>
  )
}

export default AmphoraIcon
