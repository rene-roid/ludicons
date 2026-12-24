import { useId } from 'react'
import type { SVGProps } from 'react'

export interface UsersPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boo: the second person slips behind the first, who looks right and left to see where they went; then they burst
// out from hiding and the first one shoots up out of their shoulders, wide-eyed with fright, before settling down
// again.
const css = `
.la-users-playful .la-users-playful__fx-fright, .la-users-playful .la-users-playful__fx-eyes { opacity: 0; }
.la-users-playful .la-users-playful__fx-eyes { transform-box: fill-box; transform-origin: center; }
.la-users-playful:hover .la-users-playful__friend, .la-users-playful.la-on .la-users-playful__friend { animation: la-users-playful-hide 1.2s both; }
.la-users-playful:hover .la-users-playful__head, .la-users-playful.la-on .la-users-playful__head { animation: la-users-playful-jump 1.2s both; }
.la-users-playful:hover .la-users-playful__fx-eyes, .la-users-playful.la-on .la-users-playful__fx-eyes { animation: la-users-playful-look 1.2s both; }
.la-users-playful:hover .la-users-playful__body, .la-users-playful.la-on .la-users-playful__body { animation: la-users-playful-start 1.2s both; }
.la-users-playful:hover .la-users-playful__fx-fright, .la-users-playful.la-on .la-users-playful__fx-fright { animation: la-users-playful-fright 1.2s both; }
@keyframes la-users-playful-hide {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  14%, 40% { transform: translateX(-6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-users-playful-jump {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 68% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { transform: none; }
}
@keyframes la-users-playful-look {
  0%, 14% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  14.1%, 22% { opacity: 1; transform: translateX(0.8px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  30%, 38% { opacity: 1; transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 66% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  74%, 84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-users-playful-start {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { transform: none; }
}
@keyframes la-users-playful-fright {
  0%, 44% { opacity: 0; animation-timing-function: steps(1, end); }
  44.1%, 68% { opacity: 1; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-users-playful .la-users-playful__friend, .la-users-playful .la-users-playful__head, .la-users-playful .la-users-playful__fx-eyes, .la-users-playful .la-users-playful__body, .la-users-playful .la-users-playful__fx-fright { animation: none !important; } }
`

export function UsersPlayfulIcon({ size = 24, animate, className, ...props }: UsersPlayfulIconProps) {
  const id = `la-users-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-users-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
      <path className="la-users-playful__body" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <g className="la-users-playful__head">
        <circle cx="9" cy="7" r="4" />
        <path className="la-users-playful__fx-eyes" strokeWidth={1.6} d="M7.8 6.8v.01M10.2 6.8v.01" />
      </g>
      <path className="la-users-playful__fx-fright" d="M2.2 8.4H1.2M3 4.4l-1.2-.7" />
      <g mask={`url(#${id}-behind)`}>
        <g className="la-users-playful__friend">
          <path d="M16 3.128a4 4 0 0 1 0 7.744" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        </g>
      </g>
    </svg>
  )
}

export default UsersPlayfulIcon
