import { useId, type SVGProps } from 'react'

export interface Rows2PlusTopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A row is added: the plus pushes in from the top edge and shoves the divider over to make room, and a solid new row
// drops in from the left, with the plus cut out of it. It holds, runs out on the right, and the plus and the divider
// glide back.
const css = `
.la-rows-2-plus-top .la-rows-2-plus-top__fx-block { opacity: 0; }
.la-rows-2-plus-top:hover .la-rows-2-plus-top__plus, .la-rows-2-plus-top.la-on .la-rows-2-plus-top__plus { animation: la-rows-2-plus-top-push 1.05s both; }
.la-rows-2-plus-top:hover .la-rows-2-plus-top__divider, .la-rows-2-plus-top.la-on .la-rows-2-plus-top__divider { animation: la-rows-2-plus-top-shove 1.05s both; }
.la-rows-2-plus-top:hover .la-rows-2-plus-top__fx-block, .la-rows-2-plus-top.la-on .la-rows-2-plus-top__fx-block { animation: la-rows-2-plus-top-fill 1.05s both; }
@keyframes la-rows-2-plus-top-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 52% { transform: translateY(3.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-rows-2-plus-top-shove {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  22%, 52% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-rows-2-plus-top-fill {
  0%, 6% { opacity: 1; transform: translateX(-20.5px); animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  24%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .7); }
  68%, 100% { opacity: 1; transform: translateX(20.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-rows-2-plus-top .la-rows-2-plus-top__plus, .la-rows-2-plus-top .la-rows-2-plus-top__divider, .la-rows-2-plus-top .la-rows-2-plus-top__fx-block { animation: none !important; } }
`

export function Rows2PlusTopIcon({ size = 24, animate, className, ...props }: Rows2PlusTopIconProps) {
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
      className={`la-rows-2-plus-top${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-rows-2-plus-top-frame-${id}`}>
          <rect x="2" y="2" width="20" height="20" rx="3" />
        </clipPath>
        <mask id={`la-rows-2-plus-top-cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-rows-2-plus-top__plus" stroke="#000">
            <path d="M12 2v6" />
            <path d="M9 5h6" />
          </g>
        </mask>
        <mask id={`la-rows-2-plus-top-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#la-rows-2-plus-top-frame-${id})`}>
            <g className="la-rows-2-plus-top__divider">
              <rect className="la-rows-2-plus-top__fx-block" x="2" y="-4" width="20" height="16" fill="#000" stroke="none" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-rows-2-plus-top-cut-${id})`}>
        <g clipPath={`url(#la-rows-2-plus-top-frame-${id})`}>
          <g className="la-rows-2-plus-top__divider">
            <rect className="la-rows-2-plus-top__fx-block" x="2" y="-4" width="20" height="16" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path d="M18.464 3H19a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h.535" />
      <path className="la-rows-2-plus-top__divider" d="M21 12H3" />
      <g mask={`url(#la-rows-2-plus-top-clear-${id})`}>
        <g className="la-rows-2-plus-top__plus">
          <path d="M12 2v6" />
          <path d="M9 5h6" />
        </g>
      </g>
    </svg>
  )
}

export default Rows2PlusTopIcon
