import { useId, type SVGProps } from 'react'

export interface FileDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pumped in: the arrow plunges like the handle of a pump, once, twice, and each stroke brings in more of the
// download, the page filling up solid as far as the fold; then it runs out through the bottom.
// The arrow is white where it is under: two masks share the same moving arrow and level.
const css = `
.la-file-down__fx-level { opacity: 0; }
.la-file-down:hover .la-file-down__arrow, .la-file-down.la-on .la-file-down__arrow { animation: la-file-down-pump 1.1s both; }
.la-file-down:hover .la-file-down__fx-level, .la-file-down.la-on .la-file-down__fx-level { animation: la-file-down-level 1.1s both, la-file-down-show 1.1s both; }
@keyframes la-file-down-show {
  0%, 13.9% { opacity: 0; }
  14%, 92% { opacity: 1; }
  92.1%, 100% { opacity: 0; }
}
@keyframes la-file-down-pump {
  0% { transform: none; animation-timing-function: ease-in-out; }
  9% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-file-down-level {
  0%, 14% { transform: translateY(13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 41% { transform: translateY(7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 72% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  92%, 100% { transform: translateY(13px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-down .la-file-down__arrow, .la-file-down .la-file-down__fx-level { animation: none !important; } }
`

export function FileDownIcon({ size = 24, animate, className, ...props }: FileDownIconProps) {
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
      className={`la-file-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-down-page-${id}`}><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /></clipPath>
        <mask id={`la-file-down-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-file-down__arrow">
            <path stroke="#000" d="M12 18v-6" />
            <path stroke="#000" d="m9 15 3 3 3-3" />
          </g>
        </mask>
        <mask id={`la-file-down-line-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-file-down__fx-level" x="0" y="10.8" width="24" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-file-down-ink-${id})`}>
        <g clipPath={`url(#la-file-down-page-${id})`}>
          <rect className="la-file-down__fx-level" x="0" y="10.8" width="24" height="13" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g mask={`url(#la-file-down-line-${id})`}>
        <g className="la-file-down__arrow">
          <path d="M12 18v-6" />
          <path d="m9 15 3 3 3-3" />
        </g>
      </g>
    </svg>
  )
}

export default FileDownIcon
