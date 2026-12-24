import { type SVGProps, useId } from 'react'

export interface TagPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tag added: the plus moves onto the middle of the tag as its open side closes, colour spreads from the hole until
// the tag is solid with the plus in white, then clears from the hole outwards, and the plus goes back to its corner.
const css = `
.la-tag-plus .la-tag-plus__fx-side, .la-tag-plus .la-tag-plus__fx-ink { opacity: 0; }
.la-tag-plus .la-tag-plus__from, .la-tag-plus .la-tag-plus__gone { transform-box: view-box; transform-origin: 7.5px 7.5px; }
.la-tag-plus:hover .la-tag-plus__symbol, .la-tag-plus.la-on .la-tag-plus__symbol { animation: la-tag-plus-symbol 1.1s both; }
.la-tag-plus:hover .la-tag-plus__fx-side, .la-tag-plus.la-on .la-tag-plus__fx-side { animation: la-tag-plus-fx-side 1.1s both; }
.la-tag-plus:hover .la-tag-plus__from, .la-tag-plus.la-on .la-tag-plus__from { animation: la-tag-plus-from 1.1s both; }
.la-tag-plus:hover .la-tag-plus__gone, .la-tag-plus.la-on .la-tag-plus__gone { animation: la-tag-plus-gone 1.1s both; }
.la-tag-plus:hover .la-tag-plus__fx-ink, .la-tag-plus.la-on .la-tag-plus__fx-ink { animation: la-tag-plus-fx-ink 1.1s both; }
@keyframes la-tag-plus-symbol {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.27%, 72.73% { transform: translate(-7px, -.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97.27%, 100% { transform: none; }
}
@keyframes la-tag-plus-fx-side {
  0% { opacity: 0; stroke-dasharray: 0 16.8 0 30; animation-timing-function: steps(1, end); }
  10% { opacity: 1; stroke-dasharray: .1 16.8 13 30; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.27%, 73.64% { opacity: 1; stroke-dasharray: 8.5 0 13 30; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90% { opacity: 1; stroke-dasharray: .1 16.8 13 30; animation-timing-function: steps(1, end); }
  90.09%, 100% { opacity: 0; stroke-dasharray: .1 16.8 13 30; }
}
@keyframes la-tag-plus-from {
  0%, 20.91% { transform: scale(0); animation-timing-function: cubic-bezier(.5, .1, .5, 1); }
  43.64%, 100% { transform: none; }
}
@keyframes la-tag-plus-gone {
  0%, 55.45% { transform: scale(0); animation-timing-function: cubic-bezier(.5, .1, .6, 1); }
  77.27%, 100% { transform: none; }
}
@keyframes la-tag-plus-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.91% { opacity: 1; animation-timing-function: steps(1, end); }
  78.18%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tag-plus .la-tag-plus__symbol, .la-tag-plus .la-tag-plus__fx-side, .la-tag-plus .la-tag-plus__from, .la-tag-plus .la-tag-plus__gone, .la-tag-plus .la-tag-plus__fx-ink { animation: none !important; } }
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
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-tag-plus__from" cx="7.5" cy="7.5" r="16" fill="#fff" stroke="none" />
          <circle className="la-tag-plus__gone" cx="7.5" cy="7.5" r="16" fill="#000" stroke="none" />
          <circle cx="7.5" cy="7.5" r="1.7" fill="#000" stroke="none" />
          <g stroke="#000">
            <g className="la-tag-plus__symbol">
              <path d="M16 13h6" />
              <path d="M19 10v6" />
            </g>
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-tag-plus__from" cx="7.5" cy="7.5" r="16" fill="#000" stroke="none" />
          <circle className="la-tag-plus__gone" cx="7.5" cy="7.5" r="16" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="m16.5 6.5-3.914-3.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l1.79-1.79" />
      <path className="la-tag-plus__fx-side" d="M16.5 6.5l4.79 4.79a2.426 2.426 0 0 1 0 3.42L16.5 19.5" />
      <g mask={`url(#${id}-bare)`}>
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
        <g className="la-tag-plus__symbol">
          <path d="M16 13h6" />
          <path d="M19 10v6" />
        </g>
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-tag-plus__fx-ink" fill="currentColor" stroke="none" d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
      </g>
    </svg>
  )
}

export default TagPlusIcon
