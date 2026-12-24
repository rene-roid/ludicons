import { type SVGProps, useId } from 'react'

export interface FolderUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A folder of their own: the shoulders draw in and sweep out again, the person turns solid, and from them the ink
// spreads over the whole folder; then it runs back to them.
const css = `
.la-folder-user__spread { transform-box: view-box; transform-origin: 18px 17px; }
.la-folder-user__fx-ink, .la-folder-user__fx-solid { opacity: 0; }
.la-folder-user:hover .la-folder-user__shoulders, .la-folder-user.la-on .la-folder-user__shoulders { animation: la-folder-user-shoulders 1s both; }
.la-folder-user:hover .la-folder-user__head, .la-folder-user.la-on .la-folder-user__head { animation: la-folder-user-head 1s both; }
.la-folder-user:hover .la-folder-user__fx-solid, .la-folder-user.la-on .la-folder-user__fx-solid { animation: la-folder-user-fx-solid-show 1s steps(1, end) both; }
.la-folder-user:hover .la-folder-user__fx-ink, .la-folder-user.la-on .la-folder-user__fx-ink { animation: la-folder-user-fx-ink-show 1s steps(1, end) both; }
.la-folder-user:hover .la-folder-user__spread, .la-folder-user.la-on .la-folder-user__spread { animation: la-folder-user-spread 1s both; }
@keyframes la-folder-user-shoulders {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  15% { stroke-dasharray: 0.16 3; stroke-dashoffset: -0.42; animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  30%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-folder-user-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  15% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25%, 100% { transform: none; }
}
@keyframes la-folder-user-fx-solid-show {
  0% { opacity: 0; }
  25% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@keyframes la-folder-user-fx-ink-show {
  0% { opacity: 0; }
  30% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@keyframes la-folder-user-spread {
  0%, 30% { transform: scale(.24); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  52%, 70% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  90% { transform: scale(.24); animation-timing-function: steps(1, end); }
  90.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-user .la-folder-user__shoulders, .la-folder-user .la-folder-user__head, .la-folder-user .la-folder-user__fx-solid, .la-folder-user .la-folder-user__fx-ink, .la-folder-user .la-folder-user__spread { animation: none !important; } }
`

export function FolderUserIcon({ size = 24, animate, className, ...props }: FolderUserIconProps) {
  const id = `la-folder-user-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-inside`}><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.67-.9l-.81-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></clipPath>
        <mask id={`${id}-around`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path d="M18 12a3 3 0 0 1 0 6 4 4 0 0 1 4 4h-8a4 4 0 0 1 4-4 3 3 0 0 1 0-6" fill="#000" stroke="#000" strokeWidth="5.4" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-inside)`}>
        <g mask={`url(#${id}-around)`}>
          <g className="la-folder-user__spread">
            <circle className="la-folder-user__fx-ink" cx="18" cy="17" r="23" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path d="M10.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
      <path className="la-folder-user__shoulders" pathLength={1} d="M22 22a4 4 0 0 0-8 0" />
      <g className="la-folder-user__head">
        <circle cx="18" cy="15" r="3" />
        <circle className="la-folder-user__fx-solid" cx="18" cy="15" r="3" fill="currentColor" />
      </g>
      <path className="la-folder-user__fx-solid" d="M22 22a4 4 0 0 0-8 0z" fill="currentColor" />
    </svg>
  )
}

export default FolderUserIcon
