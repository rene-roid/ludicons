import { type SVGProps, useId } from 'react'

export interface TreePalmIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// How palms travel: a coconut swells up under the fronds, comes loose and drops half into the sand with a thump that
// jolts the tree, and out of it a little new palm sprouts, before the sand takes it back.
const css = `
.la-tree-palm .la-tree-palm__fx-nut { transform-box: view-box; transform-origin: 19.9px 14.4px; }
.la-tree-palm .la-tree-palm__fx-nut { opacity: 0; }
.la-tree-palm .la-tree-palm__fx-nut-stem, .la-tree-palm .la-tree-palm__fx-nut-leaf { opacity: 0; }
.la-tree-palm:hover .la-tree-palm__fx-nut, .la-tree-palm.la-on .la-tree-palm__fx-nut { animation: la-tree-palm-nut 1.35s both; }
.la-tree-palm:hover .la-tree-palm__tree, .la-tree-palm.la-on .la-tree-palm__tree { animation: la-tree-palm-jolt 1.35s both; }
.la-tree-palm:hover .la-tree-palm__fx-nut-stem, .la-tree-palm.la-on .la-tree-palm__fx-nut-stem { animation: la-tree-palm-stem 1.35s both; }
.la-tree-palm:hover .la-tree-palm__fx-nut-leaf, .la-tree-palm.la-on .la-tree-palm__fx-nut-leaf { animation: la-tree-palm-leaf 1.35s both; }
@keyframes la-tree-palm-nut {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  2.96% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.81% { opacity: 1; transform: none; animation-timing-function: linear; }
  19.26% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.37% { opacity: 1; transform: translate(0px, 5.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.81% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: linear; }
  78.52% { opacity: 1; transform: translate(0px, 8px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  91.11% { opacity: 1; transform: translate(0px, 17px); animation-timing-function: steps(1, end); }
  91.19%, 100% { opacity: 0; transform: scale(0.2); }
}
@keyframes la-tree-palm-jolt {
  0% { transform: none; animation-timing-function: steps(1, end); }
  19.26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.7% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.37% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: translate(0px, 0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.44%, 100% { transform: none; }
}
@keyframes la-tree-palm-stem {
  0% { opacity: 0; stroke-dasharray: 0.1 3; animation-timing-function: steps(1, end); }
  38.52% { opacity: 1; stroke-dasharray: 0.1 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.15% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  91.19%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@keyframes la-tree-palm-leaf {
  0% { opacity: 0; stroke-dasharray: 0.1 3; animation-timing-function: steps(1, end); }
  44.44% { opacity: 1; stroke-dasharray: 0.1 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.78% { opacity: 1; stroke-dasharray: 1.05 3; animation-timing-function: steps(1, end); }
  91.19%, 100% { opacity: 0; stroke-dasharray: 1.05 3; }
}
@media (prefers-reduced-motion: reduce) { .la-tree-palm .la-tree-palm__fx-nut, .la-tree-palm .la-tree-palm__tree, .la-tree-palm .la-tree-palm__fx-nut-stem, .la-tree-palm .la-tree-palm__fx-nut-leaf { animation: none !important; } }
`

export function TreePalmIcon({ size = 24, animate, className, ...props }: TreePalmIconProps) {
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
      className={`la-tree-palm${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-tree-palm-sand-${uid}`}>
          <path d="M14 0h12v22.9H14z" />
        </clipPath>
      </defs>
      <g className="la-tree-palm__tree">
        <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4" />
        <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3" />
        <path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35" />
      </g>
      <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14" />
      <g clipPath={`url(#la-tree-palm-sand-${uid})`}>
        <g className="la-tree-palm__fx-nut" strokeWidth={1.7}>
          <circle className="la-tree-palm__fx-nut-shell" cx="19.9" cy="14.4" r="2.8" fill="currentColor" stroke="none" />
          <path className="la-tree-palm__fx-nut-stem" pathLength={1} d="M19.9 11.4V8.6" />
          <path className="la-tree-palm__fx-nut-leaf" pathLength={1} d="M19.9 8.9c-.3-1.9-2-2.3-3-.7" />
          <path className="la-tree-palm__fx-nut-leaf" pathLength={1} d="M19.9 8.9c.3-1.9 2-2.3 3-.7" />
        </g>
      </g>
    </svg>
  )
}

export default TreePalmIcon
