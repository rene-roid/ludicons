import { type SVGProps, useId } from 'react'

export interface UserPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Edited: the pen runs back along the shoulders, wiping the line out, writes it again in one stroke from the bottom up,
// and goes back to its place.
const css = `
.la-user-pen .la-user-pen__pen { transform-box: view-box; transform-origin: 13.15px 21.85px; }
.la-user-pen .la-user-pen__halo { transform-box: view-box; transform-origin: 13.15px 21.85px; }
.la-user-pen:hover .la-user-pen__pen, .la-user-pen.la-on .la-user-pen__pen { animation: la-user-pen-pen 1s both; }
.la-user-pen:hover .la-user-pen__line, .la-user-pen.la-on .la-user-pen__line { animation: la-user-pen-line 1s both; }
.la-user-pen:hover .la-user-pen__halo, .la-user-pen.la-on .la-user-pen__halo { animation: la-user-pen-pen 1s both; }
@keyframes la-user-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  15% { transform: translate(-1.65px, -6.85px) rotate(16deg); animation-timing-function: linear; }
  22.7% { transform: translate(-6.15px, -6.85px) rotate(23deg); animation-timing-function: linear; }
  26.4% { transform: translate(-8.15px, -6.31px) rotate(26deg); animation-timing-function: linear; }
  28.2% { transform: translate(-8.98px, -5.68px) rotate(28deg); animation-timing-function: linear; }
  30% { transform: translate(-9.61px, -4.85px) rotate(30deg); animation-timing-function: linear; }
  33.6% { transform: translate(-10.15px, -2.85px) rotate(33deg); animation-timing-function: linear; }
  37%, 40% { transform: translate(-10.15px, -0.85px) rotate(36deg); animation-timing-function: linear; }
  45.6% { transform: translate(-10.15px, -2.85px) rotate(33deg); animation-timing-function: linear; }
  51.5% { transform: translate(-9.61px, -4.85px) rotate(30deg); animation-timing-function: linear; }
  54.5% { transform: translate(-8.98px, -5.68px) rotate(28deg); animation-timing-function: linear; }
  57.4% { transform: translate(-8.15px, -6.31px) rotate(26deg); animation-timing-function: linear; }
  63.3% { transform: translate(-6.15px, -6.85px) rotate(23deg); animation-timing-function: linear; }
  76% { transform: translate(-1.65px, -6.85px) rotate(16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  100% { transform: none; }
}
@keyframes la-user-pen-line {
  0%, 15% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  22.7% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.352; animation-timing-function: linear; }
  26.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.516; animation-timing-function: linear; }
  28.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.598; animation-timing-function: linear; }
  30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.68; animation-timing-function: linear; }
  33.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.844; animation-timing-function: linear; }
  37%, 40% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.99; animation-timing-function: linear; }
  45.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.844; animation-timing-function: linear; }
  51.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.68; animation-timing-function: linear; }
  54.5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.598; animation-timing-function: linear; }
  57.4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.516; animation-timing-function: linear; }
  63.3% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.352; animation-timing-function: linear; }
  76%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-user-pen .la-user-pen__pen, .la-user-pen .la-user-pen__line, .la-user-pen .la-user-pen__halo { animation: none !important; } }
`

export function UserPenIcon({ size = 24, animate, className, ...props }: UserPenIconProps) {
  const id = `la-user-pen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-user-pen__halo" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <path className="la-user-pen__line" pathLength={1} d="M11.5 15H7a4 4 0 0 0-4 4v2" />
      <circle mask={`url(#${id}-gap)`} cx="10" cy="7" r="4" />
      <path className="la-user-pen__pen" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default UserPenIcon
