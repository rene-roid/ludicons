import { useId, type SVGProps } from 'react'

export interface Columns2PlusLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A column is added: the plus pushes in from the left edge and shoves the divider over to make room, and a solid new
// column drops in from the top, with the plus cut out of it. It holds, runs out through the floor, and the plus and
// the divider glide back.
const css = `
.la-columns-2-plus-left .la-columns-2-plus-left__fx-block { opacity: 0; }
.la-columns-2-plus-left:hover .la-columns-2-plus-left__plus, .la-columns-2-plus-left.la-on .la-columns-2-plus-left__plus { animation: la-columns-2-plus-left-push 1.05s both; }
.la-columns-2-plus-left:hover .la-columns-2-plus-left__divider, .la-columns-2-plus-left.la-on .la-columns-2-plus-left__divider { animation: la-columns-2-plus-left-shove 1.05s both; }
.la-columns-2-plus-left:hover .la-columns-2-plus-left__fx-block, .la-columns-2-plus-left.la-on .la-columns-2-plus-left__fx-block { animation: la-columns-2-plus-left-fill 1.05s both; }
@keyframes la-columns-2-plus-left-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 52% { transform: translateX(3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-columns-2-plus-left-shove {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 52% { transform: translateX(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-columns-2-plus-left-fill {
  0%, 6% { opacity: 1; transform: translateY(-20.5px); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  24%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  68%, 100% { opacity: 1; transform: translateY(20.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-columns-2-plus-left .la-columns-2-plus-left__plus, .la-columns-2-plus-left .la-columns-2-plus-left__divider, .la-columns-2-plus-left .la-columns-2-plus-left__fx-block { animation: none !important; } }
`

export function Columns2PlusLeftIcon({ size = 24, animate, className, ...props }: Columns2PlusLeftIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-columns-2-plus-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-columns-2-plus-left-frame-${id}`}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
        <mask id={`la-columns-2-plus-left-cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-columns-2-plus-left__plus" stroke="#000">
            <path d="M5 15V9" />
            <path d="M8 12H2" />
          </g>
        </mask>
        <mask id={`la-columns-2-plus-left-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#la-columns-2-plus-left-frame-${id})`}>
            <g className="la-columns-2-plus-left__divider">
              <rect className="la-columns-2-plus-left__fx-block" x="-4" y="2" width="16" height="20" fill="#000" stroke="none" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-columns-2-plus-left-cut-${id})`}>
        <g clipPath={`url(#la-columns-2-plus-left-frame-${id})`}>
          <g className="la-columns-2-plus-left__divider">
            <rect className="la-columns-2-plus-left__fx-block" x="-4" y="2" width="16" height="20" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path d="M3 5.536V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-.535" />
      <path className="la-columns-2-plus-left__divider" d="M12 3v18" />
      <g mask={`url(#la-columns-2-plus-left-clear-${id})`}>
        <g className="la-columns-2-plus-left__plus">
          <path d="M5 15V9" />
          <path d="M8 12H2" />
        </g>
      </g>
    </svg>
  )
}

export default Columns2PlusLeftIcon
