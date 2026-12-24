import { type SVGProps, useId } from 'react'

export interface Grid3x3OffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grid off: the slash pulls out and a wave turns the cells into solid tiles, corner to corner; then the slash
// strikes across them, and the tiles go out along the cut until only the crossed-out grid is left.
const css = `
.la-grid-3x3-off .la-grid-3x3-off__fx-t0, .la-grid-3x3-off .la-grid-3x3-off__fx-t1, .la-grid-3x3-off .la-grid-3x3-off__fx-t2, .la-grid-3x3-off .la-grid-3x3-off__fx-t3, .la-grid-3x3-off .la-grid-3x3-off__fx-heal { opacity: 0; }
.la-grid-3x3-off .la-grid-3x3-off__fx-t0, .la-grid-3x3-off .la-grid-3x3-off__fx-t1, .la-grid-3x3-off .la-grid-3x3-off__fx-t2, .la-grid-3x3-off .la-grid-3x3-off__fx-t3, .la-grid-3x3-off .la-grid-3x3-off__fx-t4 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t0, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t0 { animation: la-grid-3x3-off-t0 0.86s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t1, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t1 { animation: la-grid-3x3-off-t1 0.86s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t2, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t2 { animation: la-grid-3x3-off-t2 0.86s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t3, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t3 { animation: la-grid-3x3-off-t3 0.86s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t4, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t4 { animation: la-grid-3x3-off-t4 0.86s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__slash, .la-grid-3x3-off.la-on .la-grid-3x3-off__slash { animation: la-grid-3x3-off-slash 0.86s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-heal, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-heal { animation: la-grid-3x3-off-heal 0.86s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__knock, .la-grid-3x3-off.la-on .la-grid-3x3-off__knock { animation: la-grid-3x3-off-knock 0.86s both; }
@keyframes la-grid-3x3-off-t0 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  10.47% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.26% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.09%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-off-t1 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  15.7% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.49% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-off-t2 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  20.93% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.72% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83.72%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-off-t3 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  26.16% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.95% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  89.53%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-off-t4 {
  0% { opacity: 0; transform: scale(.55); animation-timing-function: steps(1, end); }
  31.4% { opacity: 1; transform: scale(.55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.19% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.35%, 100% { opacity: 0; transform: none; }
}
@keyframes la-grid-3x3-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.95% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  14.07% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  62.79% { opacity: 1; stroke-dasharray: .999 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  63.37%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-grid-3x3-off-heal {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.3% { opacity: 1; animation-timing-function: steps(1, end); }
  62.79%, 100% { opacity: 0; }
}
@keyframes la-grid-3x3-off-knock {
  0%, 62.79% { transform: none; animation-timing-function: steps(1, end); }
  62.91% { transform: translate(0.9px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88.37%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-3x3-off .la-grid-3x3-off__fx-t0, .la-grid-3x3-off .la-grid-3x3-off__fx-t1, .la-grid-3x3-off .la-grid-3x3-off__fx-t2, .la-grid-3x3-off .la-grid-3x3-off__fx-t3, .la-grid-3x3-off .la-grid-3x3-off__fx-t4, .la-grid-3x3-off .la-grid-3x3-off__slash, .la-grid-3x3-off .la-grid-3x3-off__fx-heal, .la-grid-3x3-off .la-grid-3x3-off__knock { animation: none !important; } }
`

export function Grid3x3OffIcon({ size = 24, animate, className, ...props }: Grid3x3OffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const linesId = `la-grid-3x3-off-lines-${uid}`
  const cutId = `la-grid-3x3-off-cut-${uid}`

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
      className={`la-grid-3x3-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={linesId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g fill="#000" stroke="none">
            <rect className="la-grid-3x3-off__fx-t0" width="7.4" height="7.4" x="1.1" y="1.1" />
            <rect className="la-grid-3x3-off__fx-t1" width="7.4" height="7.4" x="8.3" y="1.1" />
            <rect className="la-grid-3x3-off__fx-t1" width="7.4" height="7.4" x="1.1" y="8.3" />
            <rect className="la-grid-3x3-off__fx-t2" width="7.4" height="7.4" x="15.5" y="1.1" />
            <rect className="la-grid-3x3-off__fx-t2" width="7.4" height="7.4" x="8.3" y="8.3" />
            <rect className="la-grid-3x3-off__fx-t2" width="7.4" height="7.4" x="1.1" y="15.5" />
            <rect className="la-grid-3x3-off__fx-t3" width="7.4" height="7.4" x="15.5" y="8.3" />
            <rect className="la-grid-3x3-off__fx-t3" width="7.4" height="7.4" x="8.3" y="15.5" />
            <rect className="la-grid-3x3-off__fx-t4" width="7.4" height="7.4" x="15.5" y="15.5" />
          </g>
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-grid-3x3-off__slash" pathLength={1} stroke="#000" strokeWidth="5" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-grid-3x3-off__knock">
        <g mask={`url(#${linesId})`}>
          <path d="M15 9.344V3" />
          <path d="M20.414 20.414A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .586-1.414" />
          <path d="M20.656 15H21" />
          <path d="M21 9h-6.344" />
          <path d="M3 15h12v6" />
          <path d="M3 9h6v12" />
          <path d="M8.656 3H19a2 2 0 0 1 2 2v10.343" />
          <path d="M9 3v.344" />
          <path className="la-grid-3x3-off__fx-heal" d="M9 3v6h6v6h6v4a2 2 0 0 1-2 2M9 3H5a2 2 0 0 0-2 2" />
        </g>
        <g fill="currentColor" stroke="none" mask={`url(#${cutId})`}>
          <rect className="la-grid-3x3-off__fx-t0" width="5.6" height="5.6" x="2" y="2" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t1" width="5.6" height="5.6" x="9.2" y="2" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t1" width="5.6" height="5.6" x="2" y="9.2" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t2" width="5.6" height="5.6" x="16.4" y="2" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t2" width="5.6" height="5.6" x="9.2" y="9.2" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t2" width="5.6" height="5.6" x="2" y="16.4" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t3" width="5.6" height="5.6" x="16.4" y="9.2" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t3" width="5.6" height="5.6" x="9.2" y="16.4" rx="1.2" />
          <rect className="la-grid-3x3-off__fx-t4" width="5.6" height="5.6" x="16.4" y="16.4" rx="1.2" />
        </g>
        <path className="la-grid-3x3-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default Grid3x3OffIcon
