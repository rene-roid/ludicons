import { type SVGProps, useId } from 'react'

export interface IdCardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Identity checked: the two lines of details run back, the photo closes in on itself into a solid avatar, and the details
// are written in again beside it, one after the other, while it opens up.
const css = `
.la-id-card .la-id-card__fx-solid { opacity: 0; }
.la-id-card .la-id-card__hollow-body { transform-box: view-box; transform-origin: 9px 19px; }
.la-id-card .la-id-card__hollow-head { transform-box: view-box; transform-origin: 9px 12px; }
.la-id-card:hover .la-id-card__fx-solid, .la-id-card.la-on .la-id-card__fx-solid { animation: la-id-card-fx-solid 1s both; }
.la-id-card:hover .la-id-card__hollow-body, .la-id-card.la-on .la-id-card__hollow-body { animation: la-id-card-hollow-body 1s both; }
.la-id-card:hover .la-id-card__hollow-head, .la-id-card.la-on .la-id-card__hollow-head { animation: la-id-card-hollow-head 1s both; }
.la-id-card:hover .la-id-card__line-a, .la-id-card.la-on .la-id-card__line-a { animation: la-id-card-line-a 1s both; }
.la-id-card:hover .la-id-card__line-b, .la-id-card.la-on .la-id-card__line-b { animation: la-id-card-line-b 1s both; }
@keyframes la-id-card-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  99% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-id-card-hollow-body {
  0%, 6% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36%, 60% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92%, 99.9% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-id-card-hollow-head {
  0%, 13% { transform: scale(0.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43%, 67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99%, 99.9% { transform: scale(0.75); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-id-card-line-a {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  38% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-id-card-line-b {
  0%, 6% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  20% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  52% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: .98; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  74%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-id-card .la-id-card__fx-solid, .la-id-card .la-id-card__hollow-body, .la-id-card .la-id-card__hollow-head, .la-id-card .la-id-card__line-a, .la-id-card .la-id-card__line-b { animation: none !important; } }
`

export function IdCardIcon({ size = 24, animate, className, ...props }: IdCardIconProps) {
  const id = `la-id-card-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-id-card${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-id-card__hollow-body" d="M13 19a4 4 0 0 0-8 0z" />
            <circle className="la-id-card__hollow-head" cx="9" cy="12" r="3" />
          </g>
        </mask>
      </defs>
      <path d="M13 19a4 4 0 0 0-8 0" />
      <path className="la-id-card__line-a" pathLength={1} d="M16 10h2" />
      <path className="la-id-card__line-b" pathLength={1} d="M16 14h2" />
      <circle cx="9" cy="12" r="3" />
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <g className="la-id-card__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-id-card__fx-solid-body" d="M13 19a4 4 0 0 0-8 0z" />
        <circle className="la-id-card__fx-solid-head" cx="9" cy="12" r="3" />
      </g>
    </svg>
  )
}

export default IdCardIcon
