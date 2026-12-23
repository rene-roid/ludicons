import type { SVGProps } from 'react'

export interface UserLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked in: the padlock springs open, swells up and claps shut over the whole person, who is left peering out
// through the shackle and bumps against it once; then it lets go, shrinks back into its corner and snaps shut.
const css = `
.la-user-lock .la-user-lock__lock { transform-box: view-box; transform-origin: 21px 21px; }
.la-user-lock .la-user-lock__person { transform-box: view-box; transform-origin: 10px 7px; }
.la-user-lock .la-user-lock__fx-big { opacity: 0; transform-box: view-box; transform-origin: 21px 21px; }
.la-user-lock:hover .la-user-lock__shackle, .la-user-lock.la-on .la-user-lock__shackle { animation: la-user-lock-shackle 1.25s both; }
.la-user-lock:hover .la-user-lock__lock, .la-user-lock.la-on .la-user-lock__lock { animation: la-user-lock-lock 1.25s both; }
.la-user-lock:hover .la-user-lock__fx-big, .la-user-lock.la-on .la-user-lock__fx-big { animation: la-user-lock-big 1.25s both; }
.la-user-lock:hover .la-user-lock__person, .la-user-lock.la-on .la-user-lock__person { animation: la-user-lock-duck 1.25s both; }
.la-user-lock:hover .la-user-lock__body, .la-user-lock.la-on .la-user-lock__body { animation: la-user-lock-body 1.25s steps(1, end) both; }
@keyframes la-user-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.4% { transform: translateY(-2.5px); }
  80.8% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87.2% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-lock-lock {
  0% { opacity: 1; transform: none; }
  10.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.2% { opacity: 1; transform: scale(1.5); }
  19.28% { opacity: 0; transform: scale(1.5); }
  68.72% { opacity: 0; transform: scale(1.5); }
  68.8% { opacity: 1; transform: scale(1.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-user-lock-big {
  0% { opacity: 0; transform: scale(.75); }
  19.12% { opacity: 0; transform: scale(.75); }
  19.2% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.6% { opacity: 1; transform: none; }
  63.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.8% { opacity: 1; transform: scale(.75); }
  68.88% { opacity: 0; transform: scale(.75); }
  100% { opacity: 0; transform: scale(.75); }
}
@keyframes la-user-lock-duck {
  0% { transform: none; }
  12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2% { transform: translate(2px, 3.5px) scale(.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.6% { transform: translate(2px, 1px) scale(.8); }
  41.6% { transform: translate(2px, 1px) scale(.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { transform: translate(2px, 3.5px) scale(.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2% { transform: translate(2px, 1px) scale(.8); }
  64% { transform: translate(2px, 1px) scale(.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  78.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-user-lock-body {
  0% { opacity: 1; }
  21.6% { opacity: 0; }
  68% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-user-lock .la-user-lock__shackle, .la-user-lock .la-user-lock__lock, .la-user-lock .la-user-lock__fx-big, .la-user-lock .la-user-lock__person, .la-user-lock .la-user-lock__body { animation: none !important; } }
`

export function UserLockIcon({ size = 24, animate, className, ...props }: UserLockIconProps) {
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
      className={`la-user-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-lock__body" d="M9.5 15H7a4 4 0 0 0-4 4v2" />
      <circle className="la-user-lock__person" cx="10" cy="7" r="4" />
      <g className="la-user-lock__lock">
        <path className="la-user-lock__shackle" d="M19 16v-2a2 2 0 0 0-4 0v2" />
        <rect x="13" y="16" width="8" height="5" rx=".899" />
      </g>
      <g className="la-user-lock__fx-big">
        <path className="la-user-lock__fx-big-shackle" d="M5.5 12V8.5a6.5 6.5 0 0 1 13 0V12" />
        <path className="la-user-lock__fx-big-case" fill="currentColor" fillRule="evenodd" stroke="none" d="M4 11h16a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM12 13.5a1.8 1.8 0 0 0-1 3.3V19a1 1 0 0 0 2 0v-2.2a1.8 1.8 0 0 0-1-3.3z" />
      </g>
    </svg>
  )
}

export default UserLockIcon
