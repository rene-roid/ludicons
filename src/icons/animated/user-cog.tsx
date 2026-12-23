import type { SVGProps } from 'react'

export interface UserCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Being set up: the cog cranks the person like a dial. It turns clockwise in two hard clicks, each click tipping the
// head further over to the other side as if the two were geared, holds, then unwinds and lets them back upright.
const css = `
.la-user-cog .la-user-cog__head { transform-box: view-box; transform-origin: 9px 21px; }
.la-user-cog .la-user-cog__body { transform-box: view-box; transform-origin: 9px 21px; }
.la-user-cog .la-user-cog__cog { transform-box: view-box; transform-origin: 18px 15px; }
.la-user-cog:hover .la-user-cog__head, .la-user-cog.la-on .la-user-cog__head { animation: la-user-cog-crank 1.2s both; }
.la-user-cog:hover .la-user-cog__body, .la-user-cog.la-on .la-user-cog__body { animation: la-user-cog-tip 1.2s both; }
.la-user-cog:hover .la-user-cog__cog, .la-user-cog.la-on .la-user-cog__cog { animation: la-user-cog-click 1.2s both; }
@keyframes la-user-cog-crank {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(-7.0deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-user-cog-tip {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(-2.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-user-cog-click {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(67.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-cog .la-user-cog__head, .la-user-cog .la-user-cog__body, .la-user-cog .la-user-cog__cog { animation: none !important; } }
`

export function UserCogIcon({ size = 24, animate, className, ...props }: UserCogIconProps) {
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
      className={`la-user-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-user-cog__body" d="M10 15H6a4 4 0 0 0-4 4v2" />
      <circle className="la-user-cog__head" cx="9" cy="7" r="4" />
      <g className="la-user-cog__cog">
        <path d="m14.305 16.53.923-.382" />
        <path d="m15.228 13.852-.923-.383" />
        <path d="m16.852 12.228-.383-.923" />
        <path d="m16.852 17.772-.383.924" />
        <path d="m19.148 12.228.383-.923" />
        <path d="m19.53 18.696-.382-.924" />
        <path d="m20.772 13.852.924-.383" />
        <path d="m20.772 16.148.924.383" />
        <circle cx="18" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default UserCogIcon
