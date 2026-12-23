import type { SVGProps } from 'react'

export interface UserLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked down: the shackle springs up and swings open on its right leg while the person slouches away; it hangs open
// a moment, then snaps shut, knocking the padlock down, and they straighten up at once.
const css = `
.la-user-lock .la-user-lock__shackle { transform-box: view-box; transform-origin: 19px 16px; }
.la-user-lock .la-user-lock__head { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-lock .la-user-lock__body { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-lock:hover .la-user-lock__lock, .la-user-lock.la-on .la-user-lock__lock { animation: la-user-lock-jolt 1.1s both; }
.la-user-lock:hover .la-user-lock__shackle, .la-user-lock.la-on .la-user-lock__shackle { animation: la-user-lock-snap 1.1s both; }
.la-user-lock:hover .la-user-lock__head, .la-user-lock.la-on .la-user-lock__head { animation: la-user-lock-slouch 1.1s both; }
.la-user-lock:hover .la-user-lock__body, .la-user-lock.la-on .la-user-lock__body { animation: la-user-lock-tip 1.1s both; }
@keyframes la-user-lock-snap {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34%, 48% { transform: translateY(-1.2px) rotate(34deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 100% { transform: none; }
}
@keyframes la-user-lock-jolt {
  0%, 57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62%, 66% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-user-lock-slouch {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 52% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: none; }
}
@keyframes la-user-lock-tip {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  36%, 52% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-lock .la-user-lock__lock, .la-user-lock .la-user-lock__shackle, .la-user-lock .la-user-lock__head, .la-user-lock .la-user-lock__body { animation: none !important; } }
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
      <circle className="la-user-lock__head" cx="10" cy="7" r="4" />
      <g className="la-user-lock__lock">
        <path className="la-user-lock__shackle" d="M19 16v-2a2 2 0 0 0-4 0v2" />
        <rect x="13" y="16" width="8" height="5" rx=".899" />
      </g>
    </svg>
  )
}

export default UserLockIcon
