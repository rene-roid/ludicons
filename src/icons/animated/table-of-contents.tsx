import { type SVGProps, useId } from 'react'

export interface TableOfContentsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Look it up: the bar picks the first chapter, moves on to the second and is pressed, and there it opens up into
// the page itself: heading, text and page number. Then the page folds back into its line in the contents.
const css = `
.la-table-of-contents .la-table-of-contents__fx-sel, .la-table-of-contents .la-table-of-contents__fx-page, .la-table-of-contents .la-table-of-contents__fx-head, .la-table-of-contents .la-table-of-contents__fx-t1, .la-table-of-contents .la-table-of-contents__fx-t2, .la-table-of-contents .la-table-of-contents__fx-no { opacity: 0; }
.la-table-of-contents .la-table-of-contents__fx-sel { transform-box: view-box; transform-origin: 12px 5px; }
.la-table-of-contents .la-table-of-contents__fx-page { transform-box: view-box; transform-origin: 12px 12px; }
.la-table-of-contents:hover .la-table-of-contents__fx-sel, .la-table-of-contents.la-on .la-table-of-contents__fx-sel { animation: la-table-of-contents-sel 1.15s both; }
.la-table-of-contents:hover .la-table-of-contents__fx-page, .la-table-of-contents.la-on .la-table-of-contents__fx-page { animation: la-table-of-contents-page 1.15s both; }
.la-table-of-contents:hover .la-table-of-contents__fx-head, .la-table-of-contents.la-on .la-table-of-contents__fx-head { animation: la-table-of-contents-head 1.15s both; }
.la-table-of-contents:hover .la-table-of-contents__fx-t1, .la-table-of-contents.la-on .la-table-of-contents__fx-t1 { animation: la-table-of-contents-t1 1.15s both; }
.la-table-of-contents:hover .la-table-of-contents__fx-t2, .la-table-of-contents.la-on .la-table-of-contents__fx-t2 { animation: la-table-of-contents-t2 1.15s both; }
.la-table-of-contents:hover .la-table-of-contents__fx-no, .la-table-of-contents.la-on .la-table-of-contents__fx-no { animation: la-table-of-contents-no 1.15s both; }
.la-table-of-contents:hover .la-table-of-contents__rows, .la-table-of-contents.la-on .la-table-of-contents__rows { animation: la-table-of-contents-rows 1.15s both; }
@keyframes la-table-of-contents-sel {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.61%, 11.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  20%, 27.83% { opacity: 1; transform: translateY(7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.04% { opacity: 1; transform: translateY(7px) scale(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.39% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  37.48% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  86.96%, 93.91% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-of-contents-page {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.39% { opacity: 1; transform: scale(1.22, .28); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  48.7%, 76.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  86.96% { opacity: 1; transform: scale(1.22, .28); animation-timing-function: steps(1, end); }
  87.04%, 100% { opacity: 0; transform: none; }
}
@keyframes la-table-of-contents-head {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  47.83% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.91%, 76.52% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  76.61%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-table-of-contents-t1 {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  52.17% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.13%, 76.52% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  76.61%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-table-of-contents-t2 {
  0% { opacity: 0; stroke-dasharray: .02 2; animation-timing-function: steps(1, end); }
  56.52% { opacity: 1; stroke-dasharray: .02 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.48%, 76.52% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  76.61%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-table-of-contents-no {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62.61% { opacity: 1; animation-timing-function: steps(1, end); }
  76.52%, 100% { opacity: 0; }
}
@keyframes la-table-of-contents-rows {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  42.61% { opacity: 0; animation-timing-function: steps(1, end); }
  82.17%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-table-of-contents .la-table-of-contents__fx-sel, .la-table-of-contents .la-table-of-contents__fx-page, .la-table-of-contents .la-table-of-contents__fx-head, .la-table-of-contents .la-table-of-contents__fx-t1, .la-table-of-contents .la-table-of-contents__fx-t2, .la-table-of-contents .la-table-of-contents__fx-no, .la-table-of-contents .la-table-of-contents__rows { animation: none !important; } }
`

export function TableOfContentsIcon({ size = 24, animate, className, ...props }: TableOfContentsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const underId = `la-table-of-contents-under-${uid}`
  const contentsId = `la-table-of-contents-contents-${uid}`
  const textId = `la-table-of-contents-text-${uid}`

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
        <mask id={underId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-table-of-contents__fx-sel" fill="#000" stroke="none" d="M2.5 2h19a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-19a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5z" />
          <path className="la-table-of-contents__fx-page" fill="#000" stroke="none" d="M5 1h14a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2v-18a2 2 0 0 1 2-2z" />
        </mask>
        <mask id={contentsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" d="M16 5H3M21 5h.01M16 12H3M21 12h.01M16 19H3M21 19h.01" />
        </mask>
        <mask id={textId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-table-of-contents__fx-head" pathLength={1} stroke="#000" strokeWidth="3" d="M8 6h4" />
          <path className="la-table-of-contents__fx-t1" pathLength={1} stroke="#000" d="M7.500 11h9" />
          <path className="la-table-of-contents__fx-t2" pathLength={1} stroke="#000" d="M7.500 15h6" />
          <path className="la-table-of-contents__fx-no" stroke="#000" d="M12 19.500h.01" />
        </mask>
      </defs>
      <g mask={`url(#${underId})`}>
        <g className="la-table-of-contents__rows">
          <path d="M16 5H3" />
          <path d="M21 5h.01" />
          <path d="M16 12H3" />
          <path d="M21 12h.01" />
          <path d="M16 19H3" />
          <path d="M21 19h.01" />
        </g>
      </g>
      <g mask={`url(#${contentsId})`}>
        <path className="la-table-of-contents__fx-sel" fill="currentColor" stroke="none" d="M2.5 2h19a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-19a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5z" />
      </g>
      <g mask={`url(#${textId})`}>
        <path className="la-table-of-contents__fx-page" fill="currentColor" stroke="none" d="M5 1h14a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2h-14a2 2 0 0 1-2-2v-18a2 2 0 0 1 2-2z" />
      </g>
    </svg>
  )
}

export default TableOfContentsIcon
