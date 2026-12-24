import { useId, type SVGProps } from 'react'

export interface FolderUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploading: the arrow crouches and pushes up, and ink rises behind it from the foot of the folder to the top, like progress, until
// the folder is full; then the ink goes out through the top.
// The arrow is white where it is in the ink: two masks share the same rising level.
const css = `
.la-folder-up__fx-level { opacity: 0; }
.la-folder-up:hover .la-folder-up__arrow, .la-folder-up.la-on .la-folder-up__arrow { animation: la-folder-up-arrow .95s both; }
.la-folder-up:hover .la-folder-up__fx-level, .la-folder-up.la-on .la-folder-up__fx-level { animation: la-folder-up-level .95s both; }
@keyframes la-folder-up-arrow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13.68% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.3, .4, .2, 1); }
  42.11%, 63.16% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-folder-up-level {
  0%, 13.68% { opacity: 1; transform: translateY(24px); animation-timing-function: cubic-bezier(.35, .2, .3, 1); }
  49.47%, 61.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  93.68% { opacity: 1; transform: translateY(-24px); animation-timing-function: steps(1, end); }
  93.79%, 100% { opacity: 0; transform: translateY(-24px); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-up .la-folder-up__arrow, .la-folder-up .la-folder-up__fx-level { animation: none !important; } }
`

export function FolderUpIcon({ size = 24, animate, className, ...props }: FolderUpIconProps) {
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
      className={`la-folder-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-folder-up-page-${uid}`}>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </clipPath>
        <mask id={`la-folder-up-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g stroke="#000">
            <path className="la-folder-up__arrow" d="M12 16v-6M9 13l3-3 3 3" />
          </g>
        </mask>
        <mask id={`la-folder-up-line-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-folder-up__fx-level" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
      </defs>
      <g mask={`url(#la-folder-up-ink-${uid})`}>
        <g clipPath={`url(#la-folder-up-page-${uid})`}>
          <path className="la-folder-up__fx-level" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
        </g>
      </g>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <g mask={`url(#la-folder-up-line-${uid})`}>
        <g className="la-folder-up__arrow">
          <path d="M12 10v6" />
          <path d="m9 13 3-3 3 3" />
        </g>
      </g>
    </svg>
  )
}

export default FolderUpIcon
