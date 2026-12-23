import { useId, type SVGProps } from 'react'

export interface TagPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tagged: the plus is pressed onto the middle of the tag as its open side closes up, the finished tag flashes solid with
// the plus left in paper, and the plus goes back to its place.
const css = `
.la-tag-plus .la-tag-plus__fx-side, .la-tag-plus .la-tag-plus__fx-solid { opacity: 0; }
.la-tag-plus:hover .la-tag-plus__hole, .la-tag-plus.la-on .la-tag-plus__hole { animation: la-tag-plus-hide 1.1s both; }
.la-tag-plus:hover .la-tag-plus__tag, .la-tag-plus.la-on .la-tag-plus__tag { animation: la-tag-plus-knock 1.1s both; }
.la-tag-plus:hover .la-tag-plus__symbol, .la-tag-plus.la-on .la-tag-plus__symbol { animation: la-tag-plus-press 1.1s both; }
.la-tag-plus:hover .la-tag-plus__fx-side, .la-tag-plus.la-on .la-tag-plus__fx-side { animation: la-tag-plus-close 1.1s both; }
.la-tag-plus:hover .la-tag-plus__fx-solid, .la-tag-plus.la-on .la-tag-plus__fx-solid { animation: la-tag-plus-flash 1.1s both; }
@keyframes la-tag-plus-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  34% { opacity: 0; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 1; }
}
@keyframes la-tag-plus-knock {
  0%, 32% { transform: none; animation-timing-function: ease-out; }
  37%, 44% { transform: translate(.8px, .8px); animation-timing-function: ease-in-out; }
  60%, 100% { transform: none; }
}
@keyframes la-tag-plus-press {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  8% { opacity: 1; transform: translate(.6px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32% { opacity: 1; transform: translate(-7px, -.8px); animation-timing-function: steps(1, end); }
  34% { opacity: 0; transform: translate(-7px, -.8px); animation-timing-function: steps(1, end); }
  60%, 64% { opacity: 1; transform: translate(-7px, -.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; transform: none; }
}
@keyframes la-tag-plus-close {
  0%, 13.9% { opacity: 0; stroke-dasharray: 3.4 13 13 30; animation-timing-function: steps(1, end); }
  14% { opacity: 1; stroke-dasharray: .1 16.8 13 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 66% { opacity: 1; stroke-dasharray: 8.5 0 13 30; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81% { opacity: 1; stroke-dasharray: .1 16.8 13 30; animation-timing-function: steps(1, end); }
  81.1%, 100% { opacity: 0; stroke-dasharray: .1 16.8 13 30; }
}
@keyframes la-tag-plus-flash {
  0%, 33.9% { opacity: 0; animation-timing-function: steps(1, end); }
  34%, 59.9% { opacity: 1; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tag-plus .la-tag-plus__hole, .la-tag-plus .la-tag-plus__tag, .la-tag-plus .la-tag-plus__symbol, .la-tag-plus .la-tag-plus__fx-side, .la-tag-plus .la-tag-plus__fx-solid { animation: none !important; } }
`

export function TagPlusIcon({ size = 24, animate, className, ...props }: TagPlusIconProps) {
  const id = `la-tag-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tag-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-plus`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="7.5" cy="7.5" r="1.4" fill="#000" stroke="none" />
          <path stroke="#000" d="M9 12.2h6M12 9.2v6" />
        </mask>
      </defs>
      <g className="la-tag-plus__tag">
        <path d="m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79" />
        <path className="la-tag-plus__fx-side" d="M16.5 6.5l4.79 4.79a2.426 2.426 0 0 1 0 3.42L16.5 19.5" />
        <circle className="la-tag-plus__hole" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        <g className="la-tag-plus__symbol">
          <path d="M16 13h6" />
          <path d="M19 10v6" />
        </g>
        <g mask={`url(#${id}-plus)`}>
          <path className="la-tag-plus__fx-solid" fill="currentColor" d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
        </g>
      </g>
    </svg>
  )
}

export default TagPlusIcon
