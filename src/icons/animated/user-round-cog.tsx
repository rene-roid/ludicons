import type { SVGProps } from 'react'

export interface UserRoundCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Being set up: the cog cranks the person like a dial. It turns clockwise in two hard clicks, each click tipping the
// head further over to the other side as if the two were geared, holds, then unwinds and lets them back upright.
const css = `
.la-user-round-cog .la-user-round-cog__head { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-round-cog .la-user-round-cog__body { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-round-cog .la-user-round-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-user-round-cog:hover .la-user-round-cog__head, .la-user-round-cog.la-on .la-user-round-cog__head { animation: la-user-round-cog-crank 1.2s both; }
.la-user-round-cog:hover .la-user-round-cog__body, .la-user-round-cog.la-on .la-user-round-cog__body { animation: la-user-round-cog-tip 1.2s both; }
.la-user-round-cog:hover .la-user-round-cog__cog, .la-user-round-cog.la-on .la-user-round-cog__cog { animation: la-user-round-cog-click 1.2s both; }
@keyframes la-user-round-cog-crank {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(-7.0deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-user-round-cog-tip {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(-2.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-user-round-cog-click {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(67.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-cog .la-user-round-cog__head, .la-user-round-cog .la-user-round-cog__body, .la-user-round-cog .la-user-round-cog__cog { animation: none !important; } }
`

export function UserRoundCogIcon({ size = 24, animate, className, ...props }: UserRoundCogIconProps) {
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
      className={`la-user-round-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-round-cog__body" d="M2 21a8 8 0 0 1 10.434-7.62" />
      <circle className="la-user-round-cog__head" cx="10" cy="8" r="5" />
      <g className="la-user-round-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.228 16.852-.923-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.772 16.852.924-.383" />
        <path d="m20.772 19.148.924.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default UserRoundCogIcon
