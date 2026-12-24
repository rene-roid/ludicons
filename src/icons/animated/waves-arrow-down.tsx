import { type SVGProps, useId } from 'react'

export interface WavesArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A dive: the arrow springs up and plunges head first into the water, a splash leaps up on both sides and settles again
// over the spot, and the next arrow lines up to go.
const css = `
.la-waves-arrow-down .la-waves-arrow-down__fx-roll, .la-waves-arrow-down .la-waves-arrow-down__fx-roll-far, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-1, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-2, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-3, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-4, .la-waves-arrow-down .la-waves-arrow-down__fx-jet { opacity: 0; }
.la-waves-arrow-down .la-waves-arrow-down__fx-drop-1, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-2, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-3, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-4 { transform-box: view-box; transform-origin: 12px 11px; }
.la-waves-arrow-down:hover .la-waves-arrow-down__line, .la-waves-arrow-down.la-on .la-waves-arrow-down__line { animation: la-waves-arrow-down-line 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__fx-roll, .la-waves-arrow-down.la-on .la-waves-arrow-down__fx-roll { animation: la-waves-arrow-down-roll 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__fx-roll-far, .la-waves-arrow-down.la-on .la-waves-arrow-down__fx-roll-far { animation: la-waves-arrow-down-roll-far 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__surf, .la-waves-arrow-down.la-on .la-waves-arrow-down__surf { animation: la-waves-arrow-down-surf 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__dive, .la-waves-arrow-down.la-on .la-waves-arrow-down__dive { animation: la-waves-arrow-down-dive 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__shaft, .la-waves-arrow-down.la-on .la-waves-arrow-down__shaft { animation: la-waves-arrow-down-shaft 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__barb, .la-waves-arrow-down.la-on .la-waves-arrow-down__barb { animation: la-waves-arrow-down-barb 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__fx-drop-1, .la-waves-arrow-down.la-on .la-waves-arrow-down__fx-drop-1 { animation: la-waves-arrow-down-drop-1 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__fx-drop-2, .la-waves-arrow-down.la-on .la-waves-arrow-down__fx-drop-2 { animation: la-waves-arrow-down-drop-2 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__fx-drop-3, .la-waves-arrow-down.la-on .la-waves-arrow-down__fx-drop-3 { animation: la-waves-arrow-down-drop-3 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__fx-drop-4, .la-waves-arrow-down.la-on .la-waves-arrow-down__fx-drop-4 { animation: la-waves-arrow-down-drop-4 1.15s both; }
.la-waves-arrow-down:hover .la-waves-arrow-down__fx-jet, .la-waves-arrow-down.la-on .la-waves-arrow-down__fx-jet { animation: la-waves-arrow-down-jet 1.15s both; }
@keyframes la-waves-arrow-down-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.9% { opacity: 0; animation-timing-function: steps(1, end); }
  99.1% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-waves-arrow-down-roll {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.9% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.6% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  94.8% { opacity: 1; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; animation-timing-function: steps(1, end); }
  99.1% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
  100% { opacity: 0; transform: translateX(-20px); stroke-dasharray: 20 300; stroke-dashoffset: -20; }
}
@keyframes la-waves-arrow-down-roll-far {
  0% { opacity: 0; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.9% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.6% { opacity: 1; transform: none; stroke-dasharray: 20 300; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  94.8% { opacity: 1; transform: translateX(-10px); stroke-dasharray: 20 300; stroke-dashoffset: -10; animation-timing-function: steps(1, end); }
  99.1% { opacity: 0; transform: translateX(-10px); stroke-dasharray: 20 300; stroke-dashoffset: -10; }
  100% { opacity: 0; transform: translateX(-10px); stroke-dasharray: 20 300; stroke-dashoffset: -10; }
}
@keyframes la-waves-arrow-down-surf {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2.6% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .65, 1); }
  94.8% { transform: translateX(-20px); animation-timing-function: steps(1, end); }
  99.6% { transform: none; }
  100% { transform: none; }
}
@keyframes la-waves-arrow-down-dive {
  0% { opacity: 1;transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13% { opacity: 1;transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.7% { opacity: 1;transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  28.8% { opacity: 0;transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  62.6% { opacity: 1;transform: none; }
  100% { opacity: 1;transform: none; }
}
@keyframes la-waves-arrow-down-shaft {
  0% { stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28.8% { stroke-dasharray: 0.03 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62.6% { stroke-dasharray: 0.03 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.9% { stroke-dasharray: 0.585 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.9% { stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-waves-arrow-down-barb {
  0% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  28.8% { opacity: 0;stroke-dasharray: 0.08 60; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  73.9% { opacity: 1;stroke-dasharray: 0.08 60; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.9% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
  100% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; }
}
@keyframes la-waves-arrow-down-drop-1 {
  0% { opacity: 0; transform: translate(0px, 1px) scale(0.7); animation-timing-function: steps(1, end); }
  26.1% { opacity: 1; transform: translate(0px, 1px) scale(0.7); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  39.1% { opacity: 1; transform: translate(-3.38px, -5.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  54.7% { opacity: 1; transform: translate(-5.4px, 2px); animation-timing-function: steps(1, end); }
  54.8% { opacity: 0; transform: translate(-5.4px, 2px); }
  100% { opacity: 0; transform: translate(-5.4px, 2px); }
}
@keyframes la-waves-arrow-down-drop-2 {
  0% { opacity: 0; transform: translate(0px, 1px) scale(0.7); animation-timing-function: steps(1, end); }
  26.1% { opacity: 1; transform: translate(0px, 1px) scale(0.7); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  39.1% { opacity: 1; transform: translate(3.38px, -5.5px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  54.7% { opacity: 1; transform: translate(5.4px, 2px); animation-timing-function: steps(1, end); }
  54.8% { opacity: 0; transform: translate(5.4px, 2px); }
  100% { opacity: 0; transform: translate(5.4px, 2px); }
}
@keyframes la-waves-arrow-down-drop-3 {
  0% { opacity: 0; transform: translate(0px, 1px) scale(0.7); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: translate(0px, 1px) scale(0.7); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  41.7% { opacity: 1; transform: translate(-5.63px, -2.6px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  57.3% { opacity: 1; transform: translate(-9px, 2px); animation-timing-function: steps(1, end); }
  57.4% { opacity: 0; transform: translate(-9px, 2px); }
  100% { opacity: 0; transform: translate(-9px, 2px); }
}
@keyframes la-waves-arrow-down-drop-4 {
  0% { opacity: 0; transform: translate(0px, 1px) scale(0.7); animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: translate(0px, 1px) scale(0.7); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  41.7% { opacity: 1; transform: translate(5.63px, -2.6px); animation-timing-function: cubic-bezier(.6, 0, .9, .5); }
  57.3% { opacity: 1; transform: translate(9px, 2px); animation-timing-function: steps(1, end); }
  57.4% { opacity: 0; transform: translate(9px, 2px); }
  100% { opacity: 0; transform: translate(9px, 2px); }
}
@keyframes la-waves-arrow-down-jet {
  0% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  27.8% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1;stroke-dasharray: 1.05 60; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53% { opacity: 1;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.1% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; }
  100% { opacity: 0;stroke-dasharray: 0.05 60; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-waves-arrow-down .la-waves-arrow-down__line, .la-waves-arrow-down .la-waves-arrow-down__fx-roll, .la-waves-arrow-down .la-waves-arrow-down__fx-roll-far, .la-waves-arrow-down .la-waves-arrow-down__surf, .la-waves-arrow-down .la-waves-arrow-down__dive, .la-waves-arrow-down .la-waves-arrow-down__shaft, .la-waves-arrow-down .la-waves-arrow-down__barb, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-1, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-2, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-3, .la-waves-arrow-down .la-waves-arrow-down__fx-drop-4, .la-waves-arrow-down .la-waves-arrow-down__fx-jet { animation: none !important; } }
`

export function WavesArrowDownIcon({ size = 24, animate, className, ...props }: WavesArrowDownIconProps) {
  const id = `la-waves-arrow-down-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-waves-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sea`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <path className="la-waves-arrow-down__surf" d="M2 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1V40H2z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g mask={`url(#${id}-sea)`}>
        <g className="la-waves-arrow-down__dive">
          <path className="la-waves-arrow-down__shaft" pathLength={1} d="M12 3v6l3-3" />
          <path className="la-waves-arrow-down__barb" pathLength={1} d="m9 6 3 3" />
        </g>
        <circle className="la-waves-arrow-down__fx-drop-1" cx="12" cy="11" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-waves-arrow-down__fx-drop-2" cx="12" cy="11" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-waves-arrow-down__fx-drop-3" cx="12" cy="11" r="1.25" fill="currentColor" stroke="none" />
        <circle className="la-waves-arrow-down__fx-drop-4" cx="12" cy="11" r="1.25" fill="currentColor" stroke="none" />
        <path className="la-waves-arrow-down__fx-jet" pathLength={1} strokeWidth={2.6} d="M12 12V4" />
      </g>
      <path className="la-waves-arrow-down__line" d="M2 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-waves-arrow-down__line" d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-waves-arrow-down__fx-roll" pathLength={40} d="M2 14c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path className="la-waves-arrow-down__fx-roll-far" pathLength={30} d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}

export default WavesArrowDownIcon
