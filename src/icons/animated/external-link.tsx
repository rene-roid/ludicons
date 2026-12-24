import { useId, type SVGProps } from 'react'

export interface ExternalLinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opens in a new window: the arrow winds back into the page and shoots out through its open corner, and right there it
// bursts open into a new solid window, whose text loads line by line; then the window shrinks back into the arrow.
const css = `
.la-external-link .la-external-link__fx-win { opacity: 0; }
.la-external-link .la-external-link__fx-win-in, .la-external-link .la-external-link__fx-gap { transform-box: view-box; transform-origin: 22px 2px; }
.la-external-link .la-external-link__fx-gap { transform: scale(0); }
.la-external-link .la-external-link__arrow { transform-box: view-box; transform-origin: 21px 3px; }
.la-external-link:hover .la-external-link__page, .la-external-link.la-on .la-external-link__page { animation: la-external-link-page 1.15s both; }
.la-external-link:hover .la-external-link__arrow-in, .la-external-link.la-on .la-external-link__arrow-in { animation: la-external-link-arrow-in 1.15s steps(1, end) both; }
.la-external-link:hover .la-external-link__arrow, .la-external-link.la-on .la-external-link__arrow { animation: la-external-link-arrow 1.15s both; }
.la-external-link:hover .la-external-link__fx-win, .la-external-link.la-on .la-external-link__fx-win { animation: la-external-link-fx-win 1.15s steps(1, end) both; }
.la-external-link:hover .la-external-link__fx-win-in, .la-external-link.la-on .la-external-link__fx-win-in, .la-external-link:hover .la-external-link__fx-gap, .la-external-link.la-on .la-external-link__fx-gap { animation: la-external-link-fx-win-in 1.15s both; }
.la-external-link:hover .la-external-link__t1, .la-external-link.la-on .la-external-link__t1 { animation: la-external-link-t1 1.15s both; }
.la-external-link:hover .la-external-link__t2, .la-external-link.la-on .la-external-link__t2 { animation: la-external-link-t2 1.15s both; }
@keyframes la-external-link-page {
  0% { transform: none; animation-timing-function: steps(1, end); }
  11.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.52% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.3%, 100% { transform: none; }
}
@keyframes la-external-link-arrow-in {
  0% { opacity: 1; }
  18.26% { opacity: 0; }
  78.26%, 100% { opacity: 1; }
}
@keyframes la-external-link-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.43% { transform: translate(-6px, 6px) scale(.72); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.26% { transform: none; animation-timing-function: steps(1, end); }
  78.26% { transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  92.17%, 100% { transform: none; }
}
@keyframes la-external-link-fx-win {
  0% { opacity: 0; }
  18.26% { opacity: 1; }
  78.26%, 100% { opacity: 0; }
}
@keyframes la-external-link-fx-win-in {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  18.17% { transform: scale(0); animation-timing-function: steps(1, end); }
  18.26% { transform: scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.57% { transform: none; animation-timing-function: steps(1, end); }
  70.43% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.26% { transform: scale(.25); animation-timing-function: steps(1, end); }
  78.35%, 100% { transform: scale(0); }
}
@keyframes la-external-link-t1 {
  0% { stroke-dashoffset: 7; animation-timing-function: steps(1, end); }
  33.04% { stroke-dashoffset: 7; animation-timing-function: linear; }
  41.74%, 100% { stroke-dashoffset: 0; }
}
@keyframes la-external-link-t2 {
  0% { stroke-dashoffset: 7; animation-timing-function: steps(1, end); }
  42.61% { stroke-dashoffset: 7; animation-timing-function: linear; }
  49.57%, 100% { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-external-link .la-external-link__page, .la-external-link .la-external-link__arrow-in, .la-external-link .la-external-link__arrow, .la-external-link .la-external-link__fx-win, .la-external-link .la-external-link__fx-win-in, .la-external-link .la-external-link__fx-gap, .la-external-link .la-external-link__t1, .la-external-link .la-external-link__t2 { animation: none !important; } }
`

export function ExternalLinkIcon({ size = 24, animate, className, ...props }: ExternalLinkIconProps) {
  const id = `la-external-link-${useId().replace(/\W/g, '')}`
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
      className={`la-external-link${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <rect className="la-external-link__fx-gap" x="6.5" y="-1" width="19" height="16.5" rx="3" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-type`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g stroke="#000" strokeWidth={1.6}>
            <path strokeWidth={1.4} strokeLinecap="butt" d="M8 5h15" />
            <path className="la-external-link__t1" strokeDasharray="6.4 7" d="M11.4 8.2h6.4" />
            <path className="la-external-link__t2" strokeDasharray="6.4 7" d="M11.4 11h4" />
          </g>
        </mask>
      </defs>
      <g className="la-external-link__arrow-in">
        <g className="la-external-link__arrow">
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
        </g>
      </g>
      <g mask={`url(#${id}-gap)`}>
        <path className="la-external-link__page" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </g>
      <g className="la-external-link__fx-win" fill="currentColor" stroke="none">
        <g className="la-external-link__fx-win-in">
          <rect className="la-external-link__fx-win-in-art" mask={`url(#${id}-type)`} x="8" y="1" width="15" height="13" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default ExternalLinkIcon
