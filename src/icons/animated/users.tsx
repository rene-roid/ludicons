import { useId } from 'react'
import type { SVGProps } from 'react'

export interface UsersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boo: the second person slips behind the first, who looks right and left to see where they went; then they burst
// out from hiding and the first one shoots up out of their shoulders, wide-eyed with fright, before settling down
// again.
const css = `
.la-users .la-users__fx-fright, .la-users .la-users__fx-eyes { opacity: 0; }
.la-users .la-users__fx-eyes { transform-box: fill-box; transform-origin: center; }
.la-users:hover .la-users__friend, .la-users.la-on .la-users__friend { animation: la-users-hide 1.2s both; }
.la-users:hover .la-users__head, .la-users.la-on .la-users__head { animation: la-users-jump 1.2s both; }
.la-users:hover .la-users__fx-eyes, .la-users.la-on .la-users__fx-eyes { animation: la-users-look 1.2s both; }
.la-users:hover .la-users__body, .la-users.la-on .la-users__body { animation: la-users-start 1.2s both; }
.la-users:hover .la-users__fx-fright, .la-users.la-on .la-users__fx-fright { animation: la-users-fright 1.2s both; }
@keyframes la-users-hide {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  14%, 40% { transform: translateX(-6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-users-jump {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 68% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { transform: none; }
}
@keyframes la-users-look {
  0%, 14% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  14.1%, 22% { opacity: 1; transform: translateX(0.8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  30%, 38% { opacity: 1; transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 66% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  74%, 84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-users-start {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { transform: none; }
}
@keyframes la-users-fright {
  0%, 44% { opacity: 0; animation-timing-function: steps(1, end); }
  44.1%, 68% { opacity: 1; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-users .la-users__friend, .la-users .la-users__head, .la-users .la-users__fx-eyes, .la-users .la-users__body, .la-users .la-users__fx-fright { animation: none !important; } }
`

export function UsersIcon({ size = 24, animate, className, ...props }: UsersIconProps) {
  const id = `la-users-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-users${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="9" cy="7" r="5.8" fill="#000" stroke="none" />
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v5h14z" fill="#000" stroke="#000" strokeWidth={3.6} />
        </mask>
      </defs>
      <path className="la-users__body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <g className="la-users__head">
        <circle cx="9" cy="7" r="4" />
        <path className="la-users__fx-eyes" strokeWidth={1.6} d="M7.8 6.8v.01M10.2 6.8v.01" />
      </g>
      <path className="la-users__fx-fright" d="M2.2 8.4H1.2M3 4.4l-1.2-.7" />
      <g mask={`url(#${id}-behind)`}>
        <g className="la-users__friend">
          <path d="M16 3.128a4 4 0 0 1 0 7.744" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        </g>
      </g>
    </svg>
  )
}

export default UsersIcon
