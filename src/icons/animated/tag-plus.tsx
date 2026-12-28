import { type SVGProps } from 'react'

export interface TagPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tag added: the open side of the tag draws shut as the plus moves onto the middle of it, it stands there
// whole for a moment, and then the side opens and the plus goes back to its corner.
const css = `
.la-tag-plus .la-tag-plus__fx-side { opacity: 0; }
.la-tag-plus:hover .la-tag-plus__symbol, .la-tag-plus.la-on .la-tag-plus__symbol { animation: la-tag-plus-symbol 0.95s both; }
.la-tag-plus:hover .la-tag-plus__fx-side, .la-tag-plus.la-on .la-tag-plus__fx-side { animation: la-tag-plus-fx-side 0.95s both; }
@keyframes la-tag-plus-symbol {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 58% { transform: translate(-7px, -.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-tag-plus-fx-side {
  0% { opacity: 0; stroke-dasharray: .1 16.8 13 30; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: .1 16.8 13 30; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 58% { opacity: 1; stroke-dasharray: 8.5 0 13 30; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  82% { opacity: 1; stroke-dasharray: .1 16.8 13 30; animation-timing-function: steps(1, end); }
  82.1%, 100% { opacity: 0; stroke-dasharray: .1 16.8 13 30; }
}
@media (prefers-reduced-motion: reduce) { .la-tag-plus .la-tag-plus__symbol, .la-tag-plus .la-tag-plus__fx-side { animation: none !important; } }
`

export function TagPlusIcon({ size = 24, animate, className, ...props }: TagPlusIconProps) {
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
      <g className="la-tag-plus__symbol">
        <path d="M16 13h6" />
        <path d="M19 10v6" />
      </g>
      <path d="m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79" />
      <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <path className="la-tag-plus__fx-side" d="M16.5 6.5l4.79 4.79a2.426 2.426 0 0 1 0 3.42L16.5 19.5" />
    </svg>
  )
}

export default TagPlusIcon
