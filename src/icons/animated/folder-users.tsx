import { type SVGProps, useId } from 'react'

export interface FolderUsersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shared: the second person steps back behind the first and out again to join them, the first one turns solid, and
// from the pair the ink spreads over the whole folder; then it runs back to them.
const css = `
.la-folder-users__spread { transform-box: view-box; transform-origin: 15px 17px; }
.la-folder-users__fx-ink, .la-folder-users__fx-solid { opacity: 0; }
.la-folder-users:hover .la-folder-users__second, .la-folder-users.la-on .la-folder-users__second { animation: la-folder-users-second 1s both; }
.la-folder-users:hover .la-folder-users__fx-solid, .la-folder-users.la-on .la-folder-users__fx-solid { animation: la-folder-users-fx-solid-show 1s steps(1, end) both; }
.la-folder-users:hover .la-folder-users__fx-ink, .la-folder-users.la-on .la-folder-users__fx-ink { animation: la-folder-users-fx-ink-show 1s steps(1, end) both; }
.la-folder-users:hover .la-folder-users__spread, .la-folder-users.la-on .la-folder-users__spread { animation: la-folder-users-spread 1s both; }
@keyframes la-folder-users-second {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  16%, 18% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  31%, 100% { transform: none; }
}
@keyframes la-folder-users-fx-solid-show {
  0% { opacity: 0; }
  27% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@keyframes la-folder-users-fx-ink-show {
  0% { opacity: 0; }
  30% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@keyframes la-folder-users-spread {
  0%, 30% { transform: scale(.24); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  52%, 70% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  90% { transform: scale(.24); animation-timing-function: steps(1, end); }
  90.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-users .la-folder-users__second, .la-folder-users .la-folder-users__fx-solid, .la-folder-users .la-folder-users__fx-ink, .la-folder-users .la-folder-users__spread { animation: none !important; } }
`

export function FolderUsersIcon({ size = 24, animate, className, ...props }: FolderUsersIconProps) {
  const id = `la-folder-users-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-users${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-inside`}><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.67-.9l-.81-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></clipPath>
        <mask id={`${id}-around`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="M13 12a3 3 0 0 1 0 6 4 4 0 0 1 4 4H9a4 4 0 0 1 4-4 3 3 0 0 1 0-6" fill="#000" stroke="#000" strokeWidth="5" />
          <path d="M22 22a4 4 0 0 0-1.76-3.314 1 1 0 0 1-.14-1.543 3 3 0 0 0-.6-4.741h-6v9z" fill="#000" stroke="#000" strokeWidth="5" />
        </mask>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="M13 12a3 3 0 0 1 0 6 4 4 0 0 1 4 4H9a4 4 0 0 1 4-4 3 3 0 0 1 0-6" fill="#000" stroke="#000" strokeWidth="4" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-inside)`}>
        <g mask={`url(#${id}-around)`}>
          <g className="la-folder-users__spread">
            <circle className="la-folder-users__fx-ink" cx="15" cy="17" r="21" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path d="M5.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
      <g mask={`url(#${id}-behind)`}>
        <path className="la-folder-users__second" d="M22 22a4 4 0 0 0-1.76-3.314 1 1 0 0 1-.14-1.543 3 3 0 0 0-.6-4.741" />
      </g>
      <circle cx="13" cy="15" r="3" />
      <path d="M17 22a4 4 0 0 0-8 0" />
      <circle className="la-folder-users__fx-solid" cx="13" cy="15" r="3" fill="currentColor" />
      <path className="la-folder-users__fx-solid" d="M17 22a4 4 0 0 0-8 0z" fill="currentColor" />
    </svg>
  )
}

export default FolderUsersIcon
