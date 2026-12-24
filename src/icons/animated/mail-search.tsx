import { type SVGProps, useId } from 'react'

export interface MailSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching the inbox: the lens comes over the envelope and grows, the lines of the messages run up through the glass
// and stop on the right one, bold in the middle: found; then the lens goes home.
const css = `
.la-mail-search__lens, .la-mail-search__fx-glass { transform-box: view-box; transform-origin: 18px 18px; }
.la-mail-search__fx-glass, .la-mail-search__fx-row { opacity: 0; }
.la-mail-search:hover .la-mail-search__lens, .la-mail-search.la-on .la-mail-search__lens { animation: la-mail-search-lens 1.05s both; }
.la-mail-search:hover .la-mail-search__fx-glass, .la-mail-search.la-on .la-mail-search__fx-glass { animation: la-mail-search-fx-glass 1.05s both, la-mail-search-fx-glass-show 1.05s steps(1, end) both; }
.la-mail-search:hover .la-mail-search__rows, .la-mail-search.la-on .la-mail-search__rows { animation: la-mail-search-rows 1.05s both; }
.la-mail-search:hover .la-mail-search__fx-row, .la-mail-search.la-on .la-mail-search__fx-row { animation: la-mail-search-fx-row-show 1.05s steps(1, end) both; }
@keyframes la-mail-search-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20%, 72.381% { transform: translate(-6px, -6px) scale(1.95); stroke-width: 1.03px; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95.238%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-mail-search-fx-glass {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20%, 72.381% { transform: translate(-6px, -6px) scale(1.95); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95.238%, 100% { transform: none; }
}
@keyframes la-mail-search-fx-glass-show {
  0% { opacity: 0; }
  .095% { opacity: 1; }
  95.238%, 100% { opacity: 0; }
}
@keyframes la-mail-search-rows {
  0%, 15.238% { transform: none; animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  49.524%, 68.571% { transform: translateY(-9.75px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  81.905% { transform: translateY(-15.6px); animation-timing-function: steps(1, end); }
  82%, 100% { transform: none; }
}
@keyframes la-mail-search-fx-row-show {
  0% { opacity: 0; }
  15.238% { opacity: 1; }
  81.905%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-search .la-mail-search__lens, .la-mail-search .la-mail-search__fx-glass, .la-mail-search .la-mail-search__rows, .la-mail-search .la-mail-search__fx-row { animation: none !important; } }
`

export function MailSearchIcon({ size = 24, animate, className, ...props }: MailSearchIconProps) {
  const id = `la-mail-search-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-around`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <g className="la-mail-search__fx-glass" stroke="#000" strokeWidth="2.6">
            <circle cx="18" cy="18" r="3" fill="#000" />
            <path d="m22 22-1.5-1.5" />
          </g>
        </mask>
        <clipPath id={`${id}-in`}><circle cx="18" cy="18" r="2.4" /></clipPath>
      </defs>
      <g mask={`url(#${id}-around)`}>
        <path d="M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </g>
      <g className="la-mail-search__lens">
        <g clipPath={`url(#${id}-in)`}>
          <g className="la-mail-search__rows">
            <path className="la-mail-search__fx-row" d="M16.6 19.95H18.6" strokeWidth="1.05" />
            <path className="la-mail-search__fx-row" d="M16.6 21.90H19.6" strokeWidth="1.05" />
            <path className="la-mail-search__fx-row" d="M16.6 23.85H18.2" strokeWidth="1.05" />
            <path className="la-mail-search__fx-row" d="M16.6 25.80H19.6" strokeWidth="1.05" />
            <path className="la-mail-search__fx-row" d="M16.9 27.75H19.1" strokeWidth="1.7" />
          </g>
        </g>
        <circle cx="18" cy="18" r="3" />
        <path d="m22 22-1.5-1.5" />
      </g>
    </svg>
  )
}

export default MailSearchIcon
