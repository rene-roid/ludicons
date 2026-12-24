import { type SVGProps, useId } from 'react'

export interface Grid3x3OffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Grid off: the slash is drawn back and the grid closes up behind it while a wave grows a solid tile in each cell;
// then the slash is struck across them again and the tiles shrink away.
const css = `
.la-grid-3x3-off .la-grid-3x3-off__fx-t0, .la-grid-3x3-off .la-grid-3x3-off__fx-t1, .la-grid-3x3-off .la-grid-3x3-off__fx-t2, .la-grid-3x3-off .la-grid-3x3-off__fx-t3, .la-grid-3x3-off .la-grid-3x3-off__fx-t4 { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-grid-3x3-off .la-grid-3x3-off__fx-whole { opacity: 0; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t0, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t0 { animation: la-grid-3x3-off-t0 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t1, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t1 { animation: la-grid-3x3-off-t1 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t2, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t2 { animation: la-grid-3x3-off-t2 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t3, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t3 { animation: la-grid-3x3-off-t3 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-t4, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-t4 { animation: la-grid-3x3-off-t4 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__cut, .la-grid-3x3-off.la-on .la-grid-3x3-off__cut { animation: la-grid-3x3-off-cut 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__slash, .la-grid-3x3-off.la-on .la-grid-3x3-off__slash { animation: la-grid-3x3-off-slash 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__real, .la-grid-3x3-off.la-on .la-grid-3x3-off__real { animation: la-grid-3x3-off-real 1.06s both; }
.la-grid-3x3-off:hover .la-grid-3x3-off__fx-whole, .la-grid-3x3-off.la-on .la-grid-3x3-off__fx-whole { animation: la-grid-3x3-off-whole 1.06s both; }
@keyframes la-grid-3x3-off-t0 {
  0%, 5.66% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  21.7%, 60.38% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  79.25%, 100% { transform: scale(0); }
}
@keyframes la-grid-3x3-off-t1 {
  0%, 9.91% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25.94%, 64.15% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  83.02%, 100% { transform: scale(0); }
}
@keyframes la-grid-3x3-off-t2 {
  0%, 14.15% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30.19%, 67.92% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  86.79%, 100% { transform: scale(0); }
}
@keyframes la-grid-3x3-off-t3 {
  0%, 18.4% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34.43%, 71.7% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  90.57%, 100% { transform: scale(0); }
}
@keyframes la-grid-3x3-off-t4 {
  0%, 22.64% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  38.68%, 75.47% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  94.34%, 100% { transform: scale(0); }
}
@keyframes la-grid-3x3-off-cut {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  16.98%, 43.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.12; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  60.38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-grid-3x3-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  16.98%, 43.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  60.38%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-grid-3x3-off-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.09% { opacity: 0; animation-timing-function: steps(1, end); }
  60.85%, 100% { opacity: 1; }
}
@keyframes la-grid-3x3-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  60.85%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-grid-3x3-off .la-grid-3x3-off__fx-t0, .la-grid-3x3-off .la-grid-3x3-off__fx-t1, .la-grid-3x3-off .la-grid-3x3-off__fx-t2, .la-grid-3x3-off .la-grid-3x3-off__fx-t3, .la-grid-3x3-off .la-grid-3x3-off__fx-t4, .la-grid-3x3-off .la-grid-3x3-off__cut, .la-grid-3x3-off .la-grid-3x3-off__slash, .la-grid-3x3-off .la-grid-3x3-off__real, .la-grid-3x3-off .la-grid-3x3-off__fx-whole { animation: none !important; } }
`

export function Grid3x3OffIcon({ size = 24, animate, className, ...props }: Grid3x3OffIconProps) {
  const id = `la-grid-3x3-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-lines`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g fill="#000" stroke="none">
            <rect className="la-grid-3x3-off__fx-t0" width="7.4" height="7.4" x="1.1" y="1.1" />
            <rect className="la-grid-3x3-off__fx-t1" width="7.4" height="7.4" x="8.3" y="1.1" />
            <rect className="la-grid-3x3-off__fx-t2" width="7.4" height="7.4" x="15.5" y="1.1" />
            <rect className="la-grid-3x3-off__fx-t1" width="7.4" height="7.4" x="1.1" y="8.3" />
            <rect className="la-grid-3x3-off__fx-t2" width="7.4" height="7.4" x="8.3" y="8.3" />
            <rect className="la-grid-3x3-off__fx-t3" width="7.4" height="7.4" x="15.5" y="8.3" />
            <rect className="la-grid-3x3-off__fx-t2" width="7.4" height="7.4" x="1.1" y="15.5" />
            <rect className="la-grid-3x3-off__fx-t3" width="7.4" height="7.4" x="8.3" y="15.5" />
            <rect className="la-grid-3x3-off__fx-t4" width="7.4" height="7.4" x="15.5" y="15.5" />
          </g>
        </mask>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-grid-3x3-off__cut" pathLength={1} stroke="#000" strokeWidth={5} d="m2 2 20 20" />
        </mask>
      </defs>
      <g mask={`url(#${id}-lines)`}>
        <g className="la-grid-3x3-off__real">
          <path d="M15 9.344V3" />
          <path d="M20.414 20.414A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .586-1.414" />
          <path d="M20.656 15H21" />
          <path d="M21 9h-6.344" />
          <path d="M3 15h12v6" />
          <path d="M3 9h6v12" />
          <path d="M8.656 3H19a2 2 0 0 1 2 2v10.343" />
          <path d="M9 3v.344" />
        </g>
        <g mask={`url(#${id}-cut)`}>
          <path className="la-grid-3x3-off__fx-whole" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 9h18M3 15h18M9 3v18M15 3v18" />
        </g>
      </g>
      <g fill="currentColor" stroke="none" mask={`url(#${id}-cut)`}>
        <rect className="la-grid-3x3-off__fx-t0" width="5.6" height="5.6" x="2" y="2" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t1" width="5.6" height="5.6" x="9.2" y="2" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t2" width="5.6" height="5.6" x="16.4" y="2" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t1" width="5.6" height="5.6" x="2" y="9.2" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t2" width="5.6" height="5.6" x="9.2" y="9.2" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t3" width="5.6" height="5.6" x="16.4" y="9.2" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t2" width="5.6" height="5.6" x="2" y="16.4" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t3" width="5.6" height="5.6" x="9.2" y="16.4" rx="1.2" />
        <rect className="la-grid-3x3-off__fx-t4" width="5.6" height="5.6" x="16.4" y="16.4" rx="1.2" />
      </g>
      <path className="la-grid-3x3-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default Grid3x3OffIcon
