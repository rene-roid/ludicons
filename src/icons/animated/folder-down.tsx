import { type SVGProps, useId } from 'react'

export interface FolderDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloading: the arrow draws back up and drives down, and ink comes down behind it from the top of the folder, like
// progress, until the folder is full; then the ink runs out through the foot. The arrow is white where it is in the
// ink: two masks share the same level.
const css = `
.la-folder-down .la-folder-down__fx-level { opacity: 0; }
.la-folder-down:hover .la-folder-down__arrow, .la-folder-down.la-on .la-folder-down__arrow { animation: la-folder-down-arrow 0.95s both; }
.la-folder-down:hover .la-folder-down__fx-level, .la-folder-down.la-on .la-folder-down__fx-level { animation: la-folder-down-level 0.95s both; }
@keyframes la-folder-down-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.68% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.3, .4, .2, 1); }
  42.11%, 63.16% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { transform: none; }
}
@keyframes la-folder-down-level {
  0%, 13.68% { opacity: 1; transform: translateY(-24px); animation-timing-function: cubic-bezier(.35, .2, .3, 1); }
  49.47%, 61.05% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  93.68% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  93.89%, 100% { opacity: 0; transform: translateY(24px); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-down .la-folder-down__arrow, .la-folder-down .la-folder-down__fx-level { animation: none !important; } }
`

export function FolderDownIcon({ size = 24, animate, className, ...props }: FolderDownIconProps) {
  const id = `la-folder-down-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-page`}>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-folder-down__arrow" stroke="#000" d="M12 10v6M15 13l-3 3-3-3" />
        </mask>
        <mask id={`${id}-line`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-folder-down__fx-level" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-page)`}>
          <path className="la-folder-down__fx-level" fill="currentColor" stroke="none" d="M0 0h24v24H0z" />
        </g>
      </g>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <g mask={`url(#${id}-line)`}>
        <g className="la-folder-down__arrow">
          <path d="M12 10v6" />
          <path d="m15 13-3 3-3-3" />
        </g>
      </g>
    </svg>
  )
}

export default FolderDownIcon
