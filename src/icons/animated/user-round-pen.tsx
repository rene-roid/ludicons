import { type SVGProps, useId } from 'react'

export interface UserRoundPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Edited: the pen runs back along the shoulders, wiping the line out, writes it again in one stroke from the bottom up,
// and goes back to its place.
const css = `
.la-user-round-pen .la-user-round-pen__pen { transform-box: view-box; transform-origin: 13.15px 21.85px; }
.la-user-round-pen .la-user-round-pen__halo { transform-box: view-box; transform-origin: 13.15px 21.85px; }
.la-user-round-pen:hover .la-user-round-pen__pen, .la-user-round-pen.la-on .la-user-round-pen__pen { animation: la-user-round-pen-pen 1s both; }
.la-user-round-pen:hover .la-user-round-pen__line, .la-user-round-pen.la-on .la-user-round-pen__line { animation: la-user-round-pen-line 1s both; }
.la-user-round-pen:hover .la-user-round-pen__halo, .la-user-round-pen.la-on .la-user-round-pen__halo { animation: la-user-round-pen-pen 1s both; }
@keyframes la-user-round-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15% { transform: translate(-0.33px, -8.34px) rotate(8deg); animation-timing-function: linear; }
  18.1% { transform: translate(-2.48px, -8.82px) rotate(12deg); animation-timing-function: linear; }
  21.3% { transform: translate(-4.67px, -8.7px) rotate(17deg); animation-timing-function: linear; }
  24.4% { transform: translate(-6.75px, -7.99px) rotate(21deg); animation-timing-function: linear; }
  27.6% { transform: translate(-8.56px, -6.74px) rotate(25deg); animation-timing-function: linear; }
  30.7% { transform: translate(-9.96px, -5.04px) rotate(29deg); animation-timing-function: linear; }
  33.9% { transform: translate(-10.85px, -3.03px) rotate(34deg); animation-timing-function: linear; }
  37%, 40% { transform: translate(-11.15px, -0.85px) rotate(38deg); animation-timing-function: linear; }
  45.1% { transform: translate(-10.85px, -3.03px) rotate(34deg); animation-timing-function: linear; }
  50.3% { transform: translate(-9.96px, -5.04px) rotate(29deg); animation-timing-function: linear; }
  55.4% { transform: translate(-8.56px, -6.74px) rotate(25deg); animation-timing-function: linear; }
  60.6% { transform: translate(-6.75px, -7.99px) rotate(21deg); animation-timing-function: linear; }
  65.7% { transform: translate(-4.67px, -8.7px) rotate(17deg); animation-timing-function: linear; }
  70.9% { transform: translate(-2.48px, -8.82px) rotate(12deg); animation-timing-function: linear; }
  76% { transform: translate(-0.33px, -8.34px) rotate(8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-user-round-pen-line {
  0%, 15% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  18.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.143; animation-timing-function: linear; }
  21.3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.286; animation-timing-function: linear; }
  24.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.429; animation-timing-function: linear; }
  27.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.571; animation-timing-function: linear; }
  30.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.714; animation-timing-function: linear; }
  33.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.857; animation-timing-function: linear; }
  37%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: linear; }
  45.1% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.857; animation-timing-function: linear; }
  50.3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.714; animation-timing-function: linear; }
  55.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.571; animation-timing-function: linear; }
  60.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.429; animation-timing-function: linear; }
  65.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.286; animation-timing-function: linear; }
  70.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.143; animation-timing-function: linear; }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-round-pen .la-user-round-pen__pen, .la-user-round-pen .la-user-round-pen__line, .la-user-round-pen .la-user-round-pen__halo { animation: none !important; } }
`

export function UserRoundPenIcon({ size = 24, animate, className, ...props }: UserRoundPenIconProps) {
  const id = `la-user-round-pen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-round-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-user-round-pen__halo" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <path className="la-user-round-pen__line" pathLength={1} d="M2 21a8 8 0 0 1 10.821-7.487" />
      <circle mask={`url(#${id}-gap)`} cx="10" cy="8" r="5" />
      <path className="la-user-round-pen__pen" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default UserRoundPenIcon
