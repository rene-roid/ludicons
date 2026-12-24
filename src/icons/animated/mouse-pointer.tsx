import { type SVGProps, useId } from 'react'

export interface MousePointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drag to select: the pointer pulls itself together up in the corner, presses, and drags a dashed selection box open across the
// screen; it lets go, and everything in the box is selected, solid ink; then the box is dropped and the pointer is itself again.
// Its line is made thicker as it gets smaller, so it always looks two pixels wide. The pointer, drawn fatter in a mask, keeps a clear edge.
const css = `
.la-mouse-pointer .la-mouse-pointer__fx-box, .la-mouse-pointer .la-mouse-pointer__fx-selected { opacity: 0; }
.la-mouse-pointer .la-mouse-pointer__pointer { transform-box: view-box; transform-origin: 3px 3px; }
.la-mouse-pointer:hover .la-mouse-pointer__pointer, .la-mouse-pointer.la-on .la-mouse-pointer__pointer { animation: la-mouse-pointer-pointer 1.08s both; }
.la-mouse-pointer:hover .la-mouse-pointer__press, .la-mouse-pointer.la-on .la-mouse-pointer__press { animation: la-mouse-pointer-press 1.08s both; }
.la-mouse-pointer:hover .la-mouse-pointer__fx-box, .la-mouse-pointer.la-on .la-mouse-pointer__fx-box { animation: la-mouse-pointer-box 1.08s both; }
.la-mouse-pointer:hover .la-mouse-pointer__fx-selected, .la-mouse-pointer.la-on .la-mouse-pointer__fx-selected { animation: la-mouse-pointer-selected 1.08s both; }
@keyframes la-mouse-pointer-pointer {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.963%, 17.593% { transform: translate(0px, 0px) scale(.5); stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.667%, 68.519% { transform: translate(10.6px, 10.6px) scale(.5); stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.815%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-mouse-pointer-press {
  0% { fill: transparent; animation-timing-function: steps(1, end); }
  14.815% { fill: currentColor; animation-timing-function: steps(1, end); }
  47.222%, 100% { fill: transparent; }
}
@keyframes la-mouse-pointer-box {
  0% { opacity: 0; width: .4px; height: .4px; animation-timing-function: steps(1, end); }
  17.593% { opacity: 1; width: .4px; height: .4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.667% { opacity: 1; width: 10.6px; height: 10.6px; animation-timing-function: steps(1, end); }
  47.222%, 100% { opacity: 0; width: 10.6px; height: 10.6px; }
}
@keyframes la-mouse-pointer-selected {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  47.222% { opacity: 1; animation-timing-function: steps(1, end); }
  71.296%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-pointer .la-mouse-pointer__pointer, .la-mouse-pointer .la-mouse-pointer__press, .la-mouse-pointer .la-mouse-pointer__fx-box, .la-mouse-pointer .la-mouse-pointer__fx-selected { animation: none !important; } }
`

export function MousePointerIcon({ size = 24, animate, className, ...props }: MousePointerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-mouse-pointer-halo-${uid}`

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
      className={`la-mouse-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-mouse-pointer__pointer">
            <path fill="#000" stroke="#000" strokeWidth={9} d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01zM13.47 13.47 21 21" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <rect className="la-mouse-pointer__fx-box" strokeWidth={1.6} strokeDasharray="1.7 2.7" width="10.6" height="10.6" x="3" y="3" />
        <rect className="la-mouse-pointer__fx-selected" width="12.2" height="12.2" x="2.2" y="2.2" rx="1.4" fill="currentColor" stroke="none" />
      </g>
      <g className="la-mouse-pointer__pointer">
        <path className="la-mouse-pointer__press" d="M12.79 14.52a3 3 0 0 1 1.73-1.73l4.98-1.92a1 1 0 0 0-.13-1.8l-15-6a1 1 0 0 0-1.3 1.3l6 15a1 1 0 0 0 1.86-.01z" />
        <path d="M13.47 13.47 21 21" />
      </g>
    </svg>
  )
}

export default MousePointerIcon
