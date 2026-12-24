import { useId, type SVGProps } from 'react'

export interface FileUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploading: the arrow crouches and pushes up, and ink rises behind it from the foot of the page to the top, like progress, until
// the page is full; then the ink goes out through the top.
// Arrow and fold are white where they are in the ink: two masks share the same rising level.
const css = `
.la-file-up__fx-level { opacity: 0; }
.la-file-up:hover .la-file-up__arrow, .la-file-up.la-on .la-file-up__arrow { animation: la-file-up-arrow .95s both; }
.la-file-up:hover .la-file-up__fx-level, .la-file-up.la-on .la-file-up__fx-level { animation: la-file-up-level .95s both; }
@keyframes la-file-up-arrow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13.68% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.3, .4, .2, 1); }
  42.11%, 63.16% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-file-up-level {
  0%, 13.68% { opacity: 1; transform: translateY(24px); animation-timing-function: cubic-bezier(.35, .2, .3, 1); }
  49.47%, 61.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  93.68% { opacity: 1; transform: translateY(-24px); animation-timing-function: steps(1, end); }
  93.79%, 100% { opacity: 0; transform: translateY(-24px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-up .la-file-up__arrow, .la-file-up .la-file-up__fx-level { animation: none !important; } }
`

export function FileUpIcon({ size = 24, animate, className, ...props }: FileUpIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-file-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-up-page-${uid}`}>
          <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        </clipPath>
        <mask id={`la-file-up-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000">
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path className="la-file-up__arrow" d="M12 18v-6M9 15l3-3 3 3" />
          </g>
        </mask>
        <mask id={`la-file-up-line-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-file-up__fx-level" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
      </defs>
      <g mask={`url(#la-file-up-ink-${uid})`}>
        <g clipPath={`url(#la-file-up-page-${uid})`}>
          <path className="la-file-up__fx-level" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
        </g>
      </g>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <g mask={`url(#la-file-up-line-${uid})`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <g className="la-file-up__arrow">
          <path d="M12 12v6" />
          <path d="m15 15-3-3-3 3" />
        </g>
      </g>
    </svg>
  )
}

export default FileUpIcon
