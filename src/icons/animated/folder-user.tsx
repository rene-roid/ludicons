import { type SVGProps, useId } from 'react'

export interface FolderUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A folder of their own: the outline of the person closes in on itself into a solid avatar, and from them the ink spreads
// over the whole folder; then it runs back to them and the avatar opens up again.
const css = `
.la-folder-user .la-folder-user__fx-ink { transform-box: view-box; transform-origin: 18px 18px; transform: scale(0); }
.la-folder-user .la-folder-user__fx-solid { opacity: 0; }
.la-folder-user .la-folder-user__hollow-body { transform-box: view-box; transform-origin: 18px 23px; }
.la-folder-user .la-folder-user__hollow-head { transform-box: view-box; transform-origin: 18px 15px; }
.la-folder-user:hover .la-folder-user__fx-ink, .la-folder-user.la-on .la-folder-user__fx-ink { animation: la-folder-user-fx-ink 1.1s both; }
.la-folder-user:hover .la-folder-user__fx-solid, .la-folder-user.la-on .la-folder-user__fx-solid { animation: la-folder-user-fx-solid 1.1s both; }
.la-folder-user:hover .la-folder-user__hollow-body, .la-folder-user.la-on .la-folder-user__hollow-body { animation: la-folder-user-hollow-body 1.1s both; }
.la-folder-user:hover .la-folder-user__hollow-head, .la-folder-user.la-on .la-folder-user__hollow-head { animation: la-folder-user-hollow-head 1.1s both; }
@keyframes la-folder-user-fx-ink {
  0%, 20% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.27%, 58.18% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  85.45%, 100% { transform: scale(0); }
}
@keyframes la-folder-user-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.09% { opacity: 1; animation-timing-function: steps(1, end); }
  99.09% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-folder-user-hollow-body {
  0% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.73%, 71.82% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  94.55%, 99.91% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-folder-user-hollow-head {
  0%, 4.55% { transform: scale(0.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.27%, 76.36% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99.09%, 99.91% { transform: scale(0.75); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-user .la-folder-user__fx-ink, .la-folder-user .la-folder-user__fx-solid, .la-folder-user .la-folder-user__hollow-body, .la-folder-user .la-folder-user__hollow-head { animation: none !important; } }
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
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-folder-user__hollow-body" d="M22 24v-2a4 4 0 0 0-8 0v2z" />
            <circle className="la-folder-user__hollow-head" cx="18" cy="15" r="3" />
          </g>
        </mask>
        <clipPath id={`${id}-inside`}>
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.67-.9l-.81-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
        </clipPath>
        <mask id={`${id}-around`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M18 12a3 3 0 0 1 0 6 4 4 0 0 1 4 4h-8a4 4 0 0 1 4-4 3 3 0 0 1 0-6" fill="#000" stroke="#000" strokeWidth={5.4} />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-inside)`}>
        <g mask={`url(#${id}-around)`}>
          <circle className="la-folder-user__fx-ink" cx="18" cy="18" r="23" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path d="M10.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
      <path d="M22 22a4 4 0 0 0-8 0" />
      <circle cx="18" cy="15" r="3" />
      <g className="la-folder-user__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-folder-user__fx-solid-body" d="M22 23v-1a4 4 0 0 0-8 0v1z" />
        <circle className="la-folder-user__fx-solid-head" cx="18" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default FolderUserIcon
