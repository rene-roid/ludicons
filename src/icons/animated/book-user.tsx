import { type SVGProps, useId } from 'react'

export interface BookUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next contact: a new page comes down over the person, and behind it the next one is there, a solid avatar; then their
// outline opens up, shoulders first and the head just behind.
const css = `
.la-book-user .la-book-user__fx-page { opacity: 0; }
.la-book-user .la-book-user__wipe { transform: translateY(-16px); }
.la-book-user .la-book-user__fx-solid { opacity: 0; }
.la-book-user .la-book-user__hollow-body { transform-box: view-box; transform-origin: 12px 14px; }
.la-book-user .la-book-user__hollow-head { transform-box: view-box; transform-origin: 12px 8px; }
.la-book-user:hover .la-book-user__fx-solid, .la-book-user.la-on .la-book-user__fx-solid { animation: la-book-user-fx-solid 0.85s both; }
.la-book-user:hover .la-book-user__fx-page, .la-book-user.la-on .la-book-user__fx-page { animation: la-book-user-fx-page 0.85s both; }
.la-book-user:hover .la-book-user__wipe, .la-book-user.la-on .la-book-user__wipe { animation: la-book-user-wipe 0.85s both; }
.la-book-user:hover .la-book-user__hollow-body, .la-book-user.la-on .la-book-user__hollow-body { animation: la-book-user-hollow-body 0.85s both; }
.la-book-user:hover .la-book-user__hollow-head, .la-book-user.la-on .la-book-user__hollow-head { animation: la-book-user-hollow-head 0.85s both; }
@keyframes la-book-user-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.12% { opacity: 1; animation-timing-function: steps(1, end); }
  99.88% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-book-user-fx-page {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  40.12%, 100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-book-user-wipe {
  0% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-book-user-hollow-body {
  0%, 55.29% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90.59%, 99.88% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-book-user-hollow-head {
  0%, 63.53% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.82%, 99.88% { transform: scale(0.63); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-book-user .la-book-user__fx-solid, .la-book-user .la-book-user__fx-page, .la-book-user .la-book-user__wipe, .la-book-user .la-book-user__hollow-body, .la-book-user .la-book-user__hollow-head { animation: none !important; } }
`

export function BookUserIcon({ size = 24, animate, className, ...props }: BookUserIconProps) {
  const id = `la-book-user-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-book-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-book-user__hollow-body" d="M15 15v-2a3 3 0 1 0-6 0v2z" />
            <circle className="la-book-user__hollow-head" cx="12" cy="8" r="2" />
          </g>
        </mask>
        <clipPath id={`${id}-page`}>
          <path className="la-book-user__wipe" d="M4 2h16v15H4z" />
        </clipPath>
      </defs>
      <path d="M15 13a3 3 0 1 0-6 0" />
      <circle cx="12" cy="8" r="2" />
      <g clipPath={`url(#${id}-page)`}>
        <g className="la-book-user__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
          <path className="la-book-user__fx-solid-body" d="M15 14v-1a3 3 0 1 0-6 0v1z" />
          <circle className="la-book-user__fx-solid-head" cx="12" cy="8" r="2" />
        </g>
      </g>
      <path className="la-book-user__fx-page" d="M6 2h13" />
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    </svg>
  )
}

export default BookUserIcon
