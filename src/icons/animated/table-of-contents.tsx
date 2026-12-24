import { type SVGProps, useId } from 'react'

export interface TableOfContentsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going through the entries: a highlight runs in over the first line, moves down to the second and to the last, with
// the entry it is on in white, and runs out along the line to its page number. Two masks invert the ink: one cuts the
// text out of the bar, one the bar out of the text.
const css = `
.la-table-of-contents .la-table-of-contents__fx-bar { opacity: 0; transform-box: view-box; transform-origin: 1px 12px; }
.la-table-of-contents:hover .la-table-of-contents__fx-bar, .la-table-of-contents.la-on .la-table-of-contents__fx-bar { animation: la-table-of-contents-fx-bar 1.1s both; }
@keyframes la-table-of-contents-fx-bar {
  0% { opacity: 1; transform: translate(0px, 0px) scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  19.09%, 27.27% { opacity: 1; transform: translate(0px, 0px) scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  41.82%, 50% { opacity: 1; transform: translate(0px, 7px) scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64.55%, 73.64% { opacity: 1; transform: translate(0px, 14px) scaleX(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.36% { opacity: 1; transform: translate(22px, 14px) scaleX(0); animation-timing-function: steps(1, end); }
  96.45%, 100% { opacity: 0; transform: translate(22px, 14px) scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-table-of-contents .la-table-of-contents__fx-bar { animation: none !important; } }
`

export function TableOfContentsIcon({ size = 24, animate, className, ...props }: TableOfContentsIconProps) {
  const id = `la-table-of-contents-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-table-of-contents${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-text`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-table-of-contents__fx-bar" x="1" y="2" width="22" height="6" rx="1.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-bar`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M16 5H3" />
            <path d="M16 12H3" />
            <path d="M16 19H3" />
            <path d="M21 5h.01" />
            <path d="M21 12h.01" />
            <path d="M21 19h.01" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-text)`}>
        <path d="M16 5H3" />
        <path d="M16 12H3" />
        <path d="M16 19H3" />
        <path d="M21 5h.01" />
        <path d="M21 12h.01" />
        <path d="M21 19h.01" />
      </g>
      <g mask={`url(#${id}-bar)`}>
        <rect className="la-table-of-contents__fx-bar" x="1" y="2" width="22" height="6" rx="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default TableOfContentsIcon
