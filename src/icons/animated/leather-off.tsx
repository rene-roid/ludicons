import { type SVGProps, useId } from 'react'

export interface LeatherOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No leather: the slash pulls out and the hide closes up and turns solid from the top down; then the slash
// strikes through it, and the ink drains away from the cut to both sides until the empty, cut outline is left.
const css = `
.la-leather-off .la-leather-off__fx-whole, .la-leather-off .la-leather-off__fx-whole-ink { opacity: 0; }
.la-leather-off:hover .la-leather-off__cut, .la-leather-off.la-on .la-leather-off__cut { animation: la-leather-off-cut 0.9s both; }
.la-leather-off:hover .la-leather-off__fx-whole, .la-leather-off.la-on .la-leather-off__fx-whole { animation: la-leather-off-whole 0.9s both; }
.la-leather-off:hover .la-leather-off__fx-whole-ink, .la-leather-off.la-on .la-leather-off__fx-whole-ink { animation: la-leather-off-ink 0.9s both; }
.la-leather-off:hover .la-leather-off__slash, .la-leather-off.la-on .la-leather-off__slash { animation: la-leather-off-slash 0.9s both; }
.la-leather-off:hover .la-leather-off__drain, .la-leather-off.la-on .la-leather-off__drain { animation: la-leather-off-drain 0.9s both; }
.la-leather-off:hover .la-leather-off__swell, .la-leather-off.la-on .la-leather-off__swell { animation: la-leather-off-swell 0.9s both; }
@keyframes la-leather-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.22% { opacity: 0; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 1; }
}
@keyframes la-leather-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.22% { opacity: 1; animation-timing-function: steps(1, end); }
  73.33%, 100% { opacity: 0; }
}
@keyframes la-leather-off-ink {
  0%, 14.44% { opacity: 1; transform: translate(0px, -21px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  41.11%, 97.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.6%, 100% { opacity: 0; transform: none; }
}
@keyframes la-leather-off-drain {
  0% { opacity: 0; stroke-width: 6; animation-timing-function: steps(1, end); }
  73.33% { opacity: 1; stroke-width: 6; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  97%, 100% { opacity: 1; stroke-width: 30; }
}
@keyframes la-leather-off-slash {
  0% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.89% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 1; animation-timing-function: steps(1, end); }
  19% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 1.03; opacity: 0; animation-timing-function: steps(1, end); }
  61.11% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0.95; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  73.33%, 100% { stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-leather-off-swell {
  0%, 61.11% { stroke-width: 2px; animation-timing-function: steps(1, end); }
  73.33%, 82.22% { stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-leather-off .la-leather-off__cut, .la-leather-off .la-leather-off__fx-whole, .la-leather-off .la-leather-off__fx-whole-ink, .la-leather-off .la-leather-off__slash, .la-leather-off .la-leather-off__swell, .la-leather-off .la-leather-off__drain { animation: none !important; } }
`

export function LeatherOffIcon({ size = 24, animate, className, ...props }: LeatherOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const hideId = `la-leather-off-hide-${uid}`
  const gapId = `la-leather-off-gap-${uid}`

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
      className={`la-leather-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={hideId}>
          <path d="M17.924 4.852a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-3.755 1.871c-.642-.21-1.463-.082-1.764.522l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479.17.17 0 0 0 .319 0 4 4 0 0 1 5.586-2.479c.621.303 1.464.181 1.773-.437l.8-1.598c.246-.493.038-1.087-.397-1.427a5 5 0 0 1 0-7.877c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={gapId}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path className="la-leather-off__slash" pathLength={1} d="m2 2 20 20" stroke="#000" strokeWidth={6} />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`${gapId}-ink`}>
          <path d="M-12-12h48v48h-48z" fill="#fff" stroke="none" />
          <path className="la-leather-off__slash" pathLength={1} d="m2 2 20 20" stroke="#000" strokeWidth={6} />
          <path className="la-leather-off__drain" d="m2 2 20 20" stroke="#000" opacity={0} />
        </mask>
      </defs>
      <g className="la-leather-off__cut">
        <path d="M18.014 12.357a5 5 0 0 1 1.907-4.296c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-.41.783" />
        <path d="M4.897 4.863a1 1 0 0 0-.584.512l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479.17.17 0 0 0 .319 0 4 4 0 0 1 5.586-2.479c.496.242 1.134.213 1.528-.124" />
      </g>
      <g className="la-leather-off__fx-whole" mask={`url(#${gapId})`}>
        <path className="la-leather-off__fx-whole-in" d="M17.924 4.852a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-3.755 1.871c-.642-.21-1.463-.082-1.764.522l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479.17.17 0 0 0 .319 0 4 4 0 0 1 5.586-2.479c.621.303 1.464.181 1.773-.437l.8-1.598c.246-.493.038-1.087-.397-1.427a5 5 0 0 1 0-7.877c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522" />
      </g>
      <g mask={`url(#${gapId}-ink)`}>
        <g clipPath={`url(#${hideId})`}>
          <path className="la-leather-off__fx-whole-ink" fill="currentColor" stroke="none" d="M3 1h18v21H3z" />
        </g>
      </g>
      <g className="la-leather-off__swell">
        <path className="la-leather-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default LeatherOffIcon
