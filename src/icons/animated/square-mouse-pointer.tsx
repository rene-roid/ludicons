import { type SVGProps, useId } from 'react'

export interface SquareMousePointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A button is clicked: the pointer glides in from the corner and the box closes up behind it into a whole button; it clicks, and the
// button goes down and lights up from the tip of the pointer, solid, with the pointer shining white on it; it lets go, the light
// opens out to the walls, and the pointer glides back to its corner. The closing corner is a stand-in.
const css = `
.la-square-mouse-pointer .la-square-mouse-pointer__pointer { transform-box: view-box; transform-origin: 12px 12.6px; }
.la-square-mouse-pointer .la-square-mouse-pointer__fx-corner { opacity: 0; }
.la-square-mouse-pointer .la-square-mouse-pointer__fx-ink, .la-square-mouse-pointer .la-square-mouse-pointer__fx-lit, .la-square-mouse-pointer .la-square-mouse-pointer__fx-hole { transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__press, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__press { animation: la-square-mouse-pointer-press 1.25s both; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__pointer, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__pointer { animation: la-square-mouse-pointer-pointer 1.25s both; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__fx-corner, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__fx-corner { animation: la-square-mouse-pointer-corner 1.25s both; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__fx-ink, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__fx-ink { animation: la-square-mouse-pointer-ink 1.25s both; }
.la-square-mouse-pointer:hover .la-square-mouse-pointer__fx-hole, .la-square-mouse-pointer.la-on .la-square-mouse-pointer__fx-hole { animation: la-square-mouse-pointer-hole 1.25s both; }
@keyframes la-square-mouse-pointer-press {
  0% { transform: none; animation-timing-function: steps(1, end); }
  36% { transform: translateY(1px); animation-timing-function: steps(1, end); }
  42.4%, 100% { transform: none; }
}
@keyframes la-square-mouse-pointer-pointer {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.2%, 31.2% { transform: translate(-4.2px, -4.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36%, 41.6% { transform: translate(-4.2px, -3.2px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8%, 65.6% { transform: translate(-4.2px, -4.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-square-mouse-pointer-corner {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4%, 70.4% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.8% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  80.88%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.03; }
}
@keyframes la-square-mouse-pointer-ink {
  0%, 36% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47.2% { transform: none; animation-timing-function: steps(1, end); }
  74.8%, 100% { transform: scale(0); }
}
@keyframes la-square-mouse-pointer-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  61.6% { transform: scale(.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  74.4% { transform: none; animation-timing-function: steps(1, end); }
  74.8%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-square-mouse-pointer .la-square-mouse-pointer__press, .la-square-mouse-pointer .la-square-mouse-pointer__pointer, .la-square-mouse-pointer .la-square-mouse-pointer__fx-corner, .la-square-mouse-pointer .la-square-mouse-pointer__fx-ink, .la-square-mouse-pointer .la-square-mouse-pointer__fx-hole { animation: none !important; } }
`

export function SquareMousePointerIcon({ size = 24, animate, className, ...props }: SquareMousePointerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const outId = `la-square-mouse-pointer-out-${uid}`
  const boxId = `la-square-mouse-pointer-box-${uid}`
  const cutId = `la-square-mouse-pointer-cut-${uid}`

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
      className={`la-square-mouse-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={outId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g clipPath={`url(#${boxId})`}>
            <circle className="la-square-mouse-pointer__fx-ink" cx="8.5" cy="9.5" r="18" fill="black" stroke="none" />
            <circle className="la-square-mouse-pointer__fx-hole" cx="8.5" cy="9.5" r="18" fill="white" stroke="none" />
          </g>
        </mask>
        <clipPath id={boxId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="3" y="3" width="18" height="18" rx="2" fill="white" stroke="none" />
          <circle className="la-square-mouse-pointer__fx-hole" cx="8.5" cy="9.5" r="18" fill="black" stroke="none" />
          <path className="la-square-mouse-pointer__pointer" fill="black" stroke="black" d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
        </mask>
      </defs>
      <g className="la-square-mouse-pointer__press">
        <g mask={`url(#${cutId})`}>
          <circle className="la-square-mouse-pointer__fx-ink la-square-mouse-pointer__fx-lit" cx="8.5" cy="9.5" r="18" fill="currentColor" stroke="none" />
        </g>
        <path d="M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" />
        <path className="la-square-mouse-pointer__fx-corner" pathLength={1} d="M21 11v8a2 2 0 0 1-2 2h-8" />
      </g>
      <g mask={`url(#${outId})`}>
        <path className="la-square-mouse-pointer__pointer" d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" />
      </g>
    </svg>
  )
}

export default SquareMousePointerIcon
