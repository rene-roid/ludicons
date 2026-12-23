import type { SVGProps } from 'react'

export interface UserPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed: the pen is lifted, set down and rules a signature line beside the person, tipping upright as the hand
// moves along, while they lean back to give it room; then it goes back to its place and the ink runs out along its
// line.
const css = `
.la-user-pen .la-user-pen__fx-ink { opacity: 0; }
.la-user-pen .la-user-pen__pen { transform-box: view-box; transform-origin: 13.1px 21.5px; }
.la-user-pen .la-user-pen__head { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-pen .la-user-pen__body { transform-box: view-box; transform-origin: 10px 21px; }
.la-user-pen:hover .la-user-pen__pen, .la-user-pen.la-on .la-user-pen__pen { animation: la-user-pen-write 1.2s both; }
.la-user-pen:hover .la-user-pen__fx-ink, .la-user-pen.la-on .la-user-pen__fx-ink { animation: la-user-pen-ink 1.2s both; }
.la-user-pen:hover .la-user-pen__head, .la-user-pen.la-on .la-user-pen__head { animation: la-user-pen-watch 1.2s both; }
.la-user-pen:hover .la-user-pen__body, .la-user-pen.la-on .la-user-pen__body { animation: la-user-pen-tip 1.2s both; }
@keyframes la-user-pen-write {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  10% { transform: translate(1px, -2.5px) rotate(-6deg); animation-timing-function: ease-in-out; }
  20%, 23% { transform: translateX(.3px); animation-timing-function: linear; }
  58%, 64% { transform: translateX(6.3px) rotate(-44deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-user-pen-ink {
  0%, 22.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; }
  23% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  58%, 70% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.8; }
  80.1%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: -1.05; }
}
@keyframes la-user-pen-watch {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 64% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-user-pen-tip {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 64% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-pen .la-user-pen__pen, .la-user-pen .la-user-pen__fx-ink, .la-user-pen .la-user-pen__head, .la-user-pen .la-user-pen__body { animation: none !important; } }
`

export function UserPenIcon({ size = 24, animate, className, ...props }: UserPenIconProps) {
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
      <path className="la-user-pen__body" d="M11.5 15H7a4 4 0 0 0-4 4v2" />
      <circle className="la-user-pen__head" cx="10" cy="7" r="4" />
      <path className="la-user-pen__fx-ink" pathLength={1} d="M13.4 21.5h6" />
      <path className="la-user-pen__pen" d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default UserPenIcon
