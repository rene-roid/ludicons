import { useId, type SVGProps } from 'react'

export interface FolderUsersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hide and seek: the friend slips away behind the first person and hides in the folder; they look for them on the left while the friend peeks out on the right, and look right while the friend is over on the left.
const css = `
.la-folder-users { overflow: visible; }
.la-folder-users__fx-right, .la-folder-users__fx-left, .la-folder-users__fx-eyes { opacity: 0; }
.la-folder-users:hover .la-folder-users__friend, .la-folder-users.la-on .la-folder-users__friend { animation: la-folder-users-hide 1.2s both; }
.la-folder-users:hover .la-folder-users__fx-eyes, .la-folder-users.la-on .la-folder-users__fx-eyes { animation: la-folder-users-seek 1.2s both; }
.la-folder-users:hover .la-folder-users__fx-right, .la-folder-users.la-on .la-folder-users__fx-right { animation: la-folder-users-right 1.2s both; }
.la-folder-users:hover .la-folder-users__fx-left, .la-folder-users.la-on .la-folder-users__fx-left { animation: la-folder-users-left 1.2s both; }
@keyframes la-folder-users-hide {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  12% { transform: translateX(-7px); opacity: 1; animation-timing-function: steps(1, end); }
  13% { transform: translateX(-7px); opacity: 0; animation-timing-function: steps(1, end); }
  78% { transform: translateX(-7px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94%, 100% { transform: none; opacity: 1; }
}
@keyframes la-folder-users-seek {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  13% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  20%, 42% { transform: translateX(-.5px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  50%, 74% { transform: translateX(.5px); opacity: 1; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  82% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { transform: none; opacity: 0; }
}
@keyframes la-folder-users-right {
  0% { transform: translateY(9px); opacity: 0; animation-timing-function: steps(1, end); }
  17% { transform: translateY(9px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 38% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45% { transform: translateY(9px); opacity: 1; animation-timing-function: steps(1, end); }
  45.1%, 100% { transform: translateY(9px); opacity: 0; }
}
@keyframes la-folder-users-left {
  0% { transform: translateY(9px); opacity: 0; animation-timing-function: steps(1, end); }
  47% { transform: translateY(9px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 68% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75% { transform: translateY(9px); opacity: 1; animation-timing-function: steps(1, end); }
  75.1%, 100% { transform: translateY(9px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-users .la-folder-users__friend, .la-folder-users .la-folder-users__fx-eyes, .la-folder-users .la-folder-users__fx-right, .la-folder-users .la-folder-users__fx-left { animation: none !important; } }
`

export function FolderUsersIcon({ size = 24, animate, className, ...props }: FolderUsersIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slotId = `la-folder-users-slot-${uid}`
  const tabId = `la-folder-users-tab-${uid}`
  const frontId = `la-folder-users-front-${uid}`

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
        <mask id={slotId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="19.7" fill="white" />
        </mask>
        <mask id={tabId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="16.7" fill="white" />
        </mask>
        <mask id={frontId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <path d="M13 15v.01" stroke="black" strokeWidth={10.6} />
          <path d="M17 24v-2a4 4 0 0 0-8 0v2z" fill="black" stroke="black" strokeWidth={4.4} />
        </mask>
      </defs>
      <g mask={`url(#${slotId})`}>
          <g className="la-folder-users__fx-right">
            <circle className="la-folder-users__fx-right-head" cx="16.2" cy="2.6" r="3.5" />
            <path className="la-folder-users__fx-right-eyes" strokeWidth={1.7} d="M15.05 2.9v.01M17.35 2.9v.01" />
          </g>
        </g>
        <g mask={`url(#${tabId})`}>
          <g className="la-folder-users__fx-left">
            <circle className="la-folder-users__fx-left-head" cx="6" cy="-0.4" r="3.5" />
            <path className="la-folder-users__fx-left-eyes" strokeWidth={1.7} d="M4.85 -0.10000000000000003v.01M7.15 -0.10000000000000003v.01" />
          </g>
        </g>
        <path d="M5.254 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.255" />
        <g mask={`url(#${frontId})`}>
          <path className="la-folder-users__friend" d="M22 22a4 4 0 0 0-1.76-3.314 1 1 0 0 1-.14-1.543 3 3 0 0 0-.6-4.741" />
        </g>
        <path d="M17 22a4 4 0 0 0-8 0" />
        <circle cx="13" cy="15" r="3" />
        <path className="la-folder-users__fx-eyes" strokeWidth={1.4} d="M12.05 15v.01M13.95 15v.01" />
    </svg>
  )
}

export default FolderUsersIcon
