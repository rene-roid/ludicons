import { useId } from 'react'
import type { SVGProps } from 'react'

export interface UsersRoundPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boo: the second person slips behind the first, who looks right and left to see where they went; then they burst
// out from hiding and the first one shoots up out of their shoulders, wide-eyed with fright, before settling down
// again.
const css = `
.la-users-round-playful .la-users-round-playful__fx-fright, .la-users-round-playful .la-users-round-playful__fx-eyes { opacity: 0; }
.la-users-round-playful .la-users-round-playful__fx-eyes { transform-box: fill-box; transform-origin: center; }
.la-users-round-playful:hover .la-users-round-playful__friend, .la-users-round-playful.la-on .la-users-round-playful__friend { animation: la-users-round-playful-hide 1.2s both; }
.la-users-round-playful:hover .la-users-round-playful__head, .la-users-round-playful.la-on .la-users-round-playful__head { animation: la-users-round-playful-jump 1.2s both; }
.la-users-round-playful:hover .la-users-round-playful__fx-eyes, .la-users-round-playful.la-on .la-users-round-playful__fx-eyes { animation: la-users-round-playful-look 1.2s both; }
.la-users-round-playful:hover .la-users-round-playful__body, .la-users-round-playful.la-on .la-users-round-playful__body { animation: la-users-round-playful-start 1.2s both; }
.la-users-round-playful:hover .la-users-round-playful__fx-fright, .la-users-round-playful.la-on .la-users-round-playful__fx-fright { animation: la-users-round-playful-fright 1.2s both; }
@keyframes la-users-round-playful-hide {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  14%, 40% { transform: translateX(-6.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  74%, 100% { transform: none; }
}
@keyframes la-users-round-playful-jump {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 68% { transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { transform: none; }
}
@keyframes la-users-round-playful-look {
  0%, 14% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  14.1%, 22% { opacity: 1; transform: translateX(1.2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  30%, 38% { opacity: 1; transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 66% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  74%, 84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-users-round-playful-start {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 68% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { transform: none; }
}
@keyframes la-users-round-playful-fright {
  0%, 44% { opacity: 0; animation-timing-function: steps(1, end); }
  44.1%, 68% { opacity: 1; animation-timing-function: steps(1, end); }
  68.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-users-round-playful .la-users-round-playful__friend, .la-users-round-playful .la-users-round-playful__head, .la-users-round-playful .la-users-round-playful__fx-eyes, .la-users-round-playful .la-users-round-playful__body, .la-users-round-playful .la-users-round-playful__fx-fright { animation: none !important; } }
`

export function UsersRoundPlayfulIcon({ size = 24, animate, className, ...props }: UsersRoundPlayfulIconProps) {
  const id = `la-users-round-playful-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-users-round-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="10" cy="8" r="6.6" fill="#000" stroke="none" />
          <path d="M18 21a8 8 0 0 0-16 0v2h16z" fill="#000" stroke="#000" strokeWidth={3} />
        </mask>
      </defs>
      <path className="la-users-round-playful__body" d="M18 21a8 8 0 0 0-16 0" />
      <g className="la-users-round-playful__head">
        <circle cx="10" cy="8" r="5" />
        <path className="la-users-round-playful__fx-eyes" strokeWidth={1.9} d="M8.3 7.7v.01M11.7 7.7v.01" />
      </g>
      <path className="la-users-round-playful__fx-fright" d="M2.6 9.4H1.6M3.4 5.2l-1.2-.7" />
      <g mask={`url(#${id}-behind)`}>
        <g className="la-users-round-playful__friend">
          <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
        </g>
      </g>
    </svg>
  )
}

export default UsersRoundPlayfulIcon
