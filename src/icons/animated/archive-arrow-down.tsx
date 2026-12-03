import { useId, type SVGProps } from 'react'

export interface ArchiveArrowDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lid flips open, the arrow drops into the box from under it and lands with a bounce, the box takes the weight, the lid shuts.
const css = `
.la-archive-arrow-down__lid { transform-box: view-box; transform-origin: 2px 8px; }
.la-archive-arrow-down__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-archive-arrow-down:hover .la-archive-arrow-down__lid, .la-archive-arrow-down.la-on .la-archive-arrow-down__lid { animation: la-archive-arrow-down-lid 1.05s ease-in-out both; }
.la-archive-arrow-down:hover .la-archive-arrow-down__box, .la-archive-arrow-down.la-on .la-archive-arrow-down__box { animation: la-archive-arrow-down-box 1.05s ease-in-out both; }
.la-archive-arrow-down:hover .la-archive-arrow-down__arrow, .la-archive-arrow-down.la-on .la-archive-arrow-down__arrow { animation: la-archive-arrow-down-drop .55s .18s both; }
@keyframes la-archive-arrow-down-lid {
  0%, 100% { transform: none; }
  18%, 60% { transform: rotate(-6deg); animation-timing-function: ease-in; }
  70% { transform: rotate(.6deg); animation-timing-function: ease-out; }
  79% { transform: rotate(-1.4deg); animation-timing-function: ease-in; }
  88% { transform: none; }
}
@keyframes la-archive-arrow-down-box {
  0%, 36%, 56%, 66%, 100% { transform: none; }
  44% { transform: translateY(.6px); }
  72% { transform: translateY(.4px); }
}
@keyframes la-archive-arrow-down-drop {
  0%   { transform: translateY(-14px); animation-timing-function: cubic-bezier(.4, 0, 1, .6); }
  55%  { transform: none; animation-timing-function: ease-out; }
  75%  { transform: translateY(-1.4px); animation-timing-function: ease-in; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-archive-arrow-down .la-archive-arrow-down__lid, .la-archive-arrow-down .la-archive-arrow-down__box, .la-archive-arrow-down .la-archive-arrow-down__arrow { animation: none !important; } }
`

export function ArchiveArrowDownIcon({ size = 24, animate, className, ...props }: ArchiveArrowDownIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-archive-arrow-down-inside-${uid}`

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
      className={`la-archive-arrow-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={insideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="9" width="24" height="15" fill="white" />
        </mask>
      </defs>
      <g className="la-archive-arrow-down__box">
        <path d="M20 8v11a2 2 0 0 1-2 2h-.343" />
        <path d="M4 8v11a2 2 0 0 0 2 2h.343" />
        <g mask={`url(#${insideId})`}>
          <g className="la-archive-arrow-down__arrow">
            <path d="M12 13v8" />
            <path d="m9 18 3 3 3-3" />
          </g>
        </g>
      </g>
      <rect className="la-archive-arrow-down__lid" x="2" y="3" width="20" height="5" rx="1" />
    </svg>
  )
}

export default ArchiveArrowDownIcon
