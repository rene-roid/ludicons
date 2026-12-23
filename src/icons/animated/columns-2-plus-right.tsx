import { useId, type SVGProps } from 'react'

export interface Columns2PlusRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A column is added: the plus pushes in from the right edge and shoves the divider over to make room, and a solid new
// column drops in from the top, with the plus cut out of it. It holds, runs out through the floor, and the plus and
// the divider glide back.
const css = `
.la-columns-2-plus-right .la-columns-2-plus-right__fx-block { opacity: 0; }
.la-columns-2-plus-right:hover .la-columns-2-plus-right__plus, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__plus { animation: la-columns-2-plus-right-push 1.05s both; }
.la-columns-2-plus-right:hover .la-columns-2-plus-right__divider, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__divider { animation: la-columns-2-plus-right-shove 1.05s both; }
.la-columns-2-plus-right:hover .la-columns-2-plus-right__fx-block, .la-columns-2-plus-right.la-on .la-columns-2-plus-right__fx-block { animation: la-columns-2-plus-right-fill 1.05s both; }
@keyframes la-columns-2-plus-right-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 52% { transform: translateX(-3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-columns-2-plus-right-shove {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 52% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-columns-2-plus-right-fill {
  0%, 6% { opacity: 1; transform: translateY(-20.5px); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  24%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  68%, 100% { opacity: 1; transform: translateY(20.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-columns-2-plus-right .la-columns-2-plus-right__plus, .la-columns-2-plus-right .la-columns-2-plus-right__divider, .la-columns-2-plus-right .la-columns-2-plus-right__fx-block { animation: none !important; } }
`

export function Columns2PlusRightIcon({ size = 24, animate, className, ...props }: Columns2PlusRightIconProps) {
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
      className={`la-columns-2-plus-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-columns-2-plus-right-frame-${id}`}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
        <mask id={`la-columns-2-plus-right-cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-columns-2-plus-right__plus" stroke="#000">
            <path d="M16 12h6" />
            <path d="M19 15V9" />
          </g>
        </mask>
        <mask id={`la-columns-2-plus-right-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#la-columns-2-plus-right-frame-${id})`}>
            <g className="la-columns-2-plus-right__divider">
              <rect className="la-columns-2-plus-right__fx-block" x="12" y="2" width="16" height="20" fill="#000" stroke="none" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-columns-2-plus-right-cut-${id})`}>
        <g clipPath={`url(#la-columns-2-plus-right-frame-${id})`}>
          <g className="la-columns-2-plus-right__divider">
            <rect className="la-columns-2-plus-right__fx-block" x="12" y="2" width="16" height="20" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path d="M21 5.536V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-.535" />
      <path className="la-columns-2-plus-right__divider" d="M12 3v18" />
      <g mask={`url(#la-columns-2-plus-right-clear-${id})`}>
        <g className="la-columns-2-plus-right__plus">
          <path d="M16 12h6" />
          <path d="M19 15V9" />
        </g>
      </g>
    </svg>
  )
}

export default Columns2PlusRightIcon
