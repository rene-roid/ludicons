import type { SVGProps } from 'react'

export interface GavelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Order, order: the gavel winds back over its sound block and comes down on it hard, twice, and each blow rings out
// across the room.
const css = `
.la-gavel .la-gavel__fx-block, .la-gavel .la-gavel__fx-near, .la-gavel .la-gavel__fx-far { opacity: 0; }
.la-gavel .la-gavel__gavel { transform-box: view-box; transform-origin: 12px 12px; }
.la-gavel .la-gavel__fx-block { transform-box: fill-box; transform-origin: 50% 100%; }
.la-gavel:hover .la-gavel__gavel, .la-gavel.la-on .la-gavel__gavel { animation: la-gavel-run-gavel 1.2s both; }
.la-gavel:hover .la-gavel__fx-block, .la-gavel.la-on .la-gavel__fx-block { animation: la-gavel-block 1.2s both; }
.la-gavel:hover .la-gavel__fx-near, .la-gavel.la-on .la-gavel__fx-near { animation: la-gavel-near 1.2s both; }
.la-gavel:hover .la-gavel__fx-far, .la-gavel.la-on .la-gavel__fx-far { animation: la-gavel-far 1.2s both; }
@keyframes la-gavel-run-gavel {
  0% { transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform:rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24%, 30% { transform:translate(2.2px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { transform:translate(1px) rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55%, 68% { transform:translate(2.2px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform:none; }
}
@keyframes la-gavel-block {
  0% { opacity:0; transform:scaleY(.2); animation-timing-function: steps(1, end); }
  4% { opacity:1; transform:scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 74% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.9% { opacity:1; transform:scaleY(.2); animation-timing-function: steps(1, end); }
  84% { opacity:0; transform:scaleY(.2); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:scaleY(.2); }
}
@keyframes la-gavel-near {
  0% { opacity:0; transform:translate(1.6px); animation-timing-function: steps(1, end); }
  24% { opacity:1; transform:translate(1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36% { opacity:1; transform:translate(0px); animation-timing-function: steps(1, end); }
  36.1% { opacity:0; transform:translate(1.6px); animation-timing-function: steps(1, end); }
  55% { opacity:1; transform:translate(1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67% { opacity:1; transform:translate(0px); animation-timing-function: steps(1, end); }
  67.1% { opacity:0; transform:translate(1.6px); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translate(1.6px); }
}
@keyframes la-gavel-far {
  0% { opacity:0; transform:translate(1.6px); animation-timing-function: steps(1, end); }
  29% { opacity:1; transform:translate(1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { opacity:1; transform:translate(0px); animation-timing-function: steps(1, end); }
  41.1% { opacity:0; transform:translate(1.6px); animation-timing-function: steps(1, end); }
  60% { opacity:1; transform:translate(1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72% { opacity:1; transform:translate(0px); animation-timing-function: steps(1, end); }
  72.1% { opacity:0; transform:translate(1.6px); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translate(1.6px); }
}
@media (prefers-reduced-motion: reduce) { .la-gavel .la-gavel__gavel, .la-gavel .la-gavel__fx-block, .la-gavel .la-gavel__fx-near, .la-gavel .la-gavel__fx-far { animation: none !important; } }
`

export function GavelIcon({ size = 24, animate, className, ...props }: GavelIconProps) {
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
      className={`la-gavel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-gavel__gavel">
        <path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381" />
        <path d="m16 16 6-6" />
        <path d="m21.5 10.5-8-8" />
        <path d="m8 8 6-6" />
        <path d="m8.5 7.5 8 8" />
      </g>
      {/* the sound block, and the ring of the blow */}
      <rect className="la-gavel__fx-block" x="13" y="19.4" width="10" height="3.6" rx="1" fill="currentColor" stroke="none" />
      <path className="la-gavel__fx-near" d="M10.2 17.4a5.4 5.4 0 0 0 0 4.8" />
      <path className="la-gavel__fx-far" d="M6.4 16.4a8.5 8.5 0 0 0 0 5.8" />
    </svg>
  )
}

export default GavelIcon
