import type { SVGProps } from 'react'

export interface UserKeyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unlocked: the key drives up beside the person's ear as if into a lock and is turned hard toward them; the turn
// tips their head over the other way, and the key is turned back and drawn out.
const css = `
.la-user-key .la-user-key__key { transform-box: view-box; transform-origin: 20px 19px; }
.la-user-key .la-user-key__head { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-key .la-user-key__body { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-key:hover .la-user-key__key, .la-user-key.la-on .la-user-key__key { animation: la-user-key-turn 1.2s both; }
.la-user-key:hover .la-user-key__head, .la-user-key.la-on .la-user-key__head { animation: la-user-key-tilt 1.2s both; }
.la-user-key:hover .la-user-key__body, .la-user-key.la-on .la-user-key__body { animation: la-user-key-tip 1.2s both; }
@keyframes la-user-key-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  12% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 36% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 60% { transform: translateY(-6px) rotate(-38deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  76% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-user-key-tilt {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 60% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-user-key-tip {
  0%, 34% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50%, 60% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-key .la-user-key__key, .la-user-key .la-user-key__head, .la-user-key .la-user-key__body { animation: none !important; } }
`

export function UserKeyIcon({ size = 24, animate, className, ...props }: UserKeyIconProps) {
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
      className={`la-user-key${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-key__body" d="M3 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 2.072.578" />
      <circle className="la-user-key__head" cx="10" cy="7" r="4" />
      <g className="la-user-key__key">
        <path d="M20 11v6" />
        <path d="M20 13h2" />
        <circle cx="20" cy="19" r="2" />
      </g>
    </svg>
  )
}

export default UserKeyIcon
