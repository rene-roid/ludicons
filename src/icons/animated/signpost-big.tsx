import { type SVGProps, useId } from 'react'

export interface SignpostBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Put up for the way you are looking for: both arms draw back behind the post, then the left one shoots out, and then the right one.
// Each arm is clipped at the middle of its post.
const css = `
.la-signpost-big:hover .la-signpost-big__left, .la-signpost-big.la-on .la-signpost-big__left { animation: la-signpost-big-left 0.74s both; }
.la-signpost-big:hover .la-signpost-big__right, .la-signpost-big.la-on .la-signpost-big__right { animation: la-signpost-big-right 0.74s both; }
@keyframes la-signpost-big-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.62%, 32.43% { transform: translateX(9px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  59.46%, 100% { transform: none; }
}
@keyframes la-signpost-big-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.62%, 54.05% { transform: translateX(-9px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  81.08%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-signpost-big .la-signpost-big__left, .la-signpost-big .la-signpost-big__right { animation: none !important; } }
`

export function SignpostBigIcon({ size = 24, animate, className, ...props }: SignpostBigIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const westId = `la-signpost-big-west-${uid}`
  const eastId = `la-signpost-big-east-${uid}`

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
      className={`la-signpost-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={westId}>
          <path d="M0 0h10v24H0z" />
        </clipPath>
        <clipPath id={eastId}>
          <path d="M14 0h10v24H14z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${westId})`}>
        <path className="la-signpost-big__left" d="M10 9H4L2 7l2-2h6" />
      </g>
      <g clipPath={`url(#${eastId})`}>
        <path className="la-signpost-big__right" d="M14 5h6l2 2-2 2h-6" />
      </g>
      <path d="M10 22V4a2 2 0 1 1 4 0v18" />
      <path d="M8 22h8" />
    </svg>
  )
}

export default SignpostBigIcon
