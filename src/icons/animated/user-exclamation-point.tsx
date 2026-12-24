import { type SVGProps, useId } from 'react'

export interface UserExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Startled: the exclamation mark leaps up, and the person ducks into their collar with wide eyes and their hair standing on
// end; as the mark comes down they calm down, the hair settles and they straighten up.
const css = `
.la-user-exclamation-point .la-user-exclamation-point__fx-hair { transform-box: view-box; transform-origin: 12px 7px; opacity: 0; transform: scale(0.57); }
.la-user-exclamation-point .la-user-exclamation-point__fx-eye { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-user-exclamation-point:hover .la-user-exclamation-point__stem, .la-user-exclamation-point.la-on .la-user-exclamation-point__stem { animation: la-user-exclamation-point-stem 1.08s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__person, .la-user-exclamation-point.la-on .la-user-exclamation-point__person { animation: la-user-exclamation-point-person 1.08s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__fx-hair, .la-user-exclamation-point.la-on .la-user-exclamation-point__fx-hair { animation: la-user-exclamation-point-fx-hair 1.08s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__fx-eye, .la-user-exclamation-point.la-on .la-user-exclamation-point__fx-eye { animation: la-user-exclamation-point-fx-eye 1.08s both; }
@keyframes la-user-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  8.33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  21.3%, 33.33% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  46.3%, 100% { transform: none; }
}
@keyframes la-user-exclamation-point-person {
  0%, 10.19% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  22.22%, 59.26% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  92.59%, 100% { transform: none; }
}
@keyframes la-user-exclamation-point-fx-hair {
  0% { opacity: 0; transform: scale(0.57); animation-timing-function: steps(1, end); }
  11.11% { opacity: 1; transform: scale(0.57); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  26.85%, 57.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.89% { opacity: 1; transform: scale(0.57); animation-timing-function: steps(1, end); }
  88.98%, 100% { opacity: 0; transform: scale(0.57); }
}
@keyframes la-user-exclamation-point-fx-eye {
  0%, 11.11% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  25%, 62.96% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.33%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-user-exclamation-point .la-user-exclamation-point__stem, .la-user-exclamation-point .la-user-exclamation-point__person, .la-user-exclamation-point .la-user-exclamation-point__fx-hair, .la-user-exclamation-point .la-user-exclamation-point__fx-eye { animation: none !important; } }
`

export function UserExclamationPointIcon({ size = 24, animate, className, ...props }: UserExclamationPointIconProps) {
  const id = `la-user-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-user-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-crown`} maskUnits="userSpaceOnUse" x="0" y="-3" width="24" height="24">
          <rect y="-3" width="24" height="24" fill="#fff" stroke="none" />
          <circle cx="12" cy="7" r="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-user-exclamation-point__person">
        <path d="M15 15H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        <g mask={`url(#${id}-crown)`}>
          <path className="la-user-exclamation-point__fx-hair" d="M9.3 5.68L7.69 4.9L6.91 1.91L9.6 2.84L9.96 -0.63L12 2.2L14.04 -0.63L14.4 2.84L17.09 1.91L16.31 4.9L14.7 5.68z" fill="currentColor" strokeWidth={.6} />
        </g>
        <circle className="la-user-exclamation-point__fx-eye" cx="10.68" cy="6.8" r="0.93" fill="currentColor" stroke="none" />
        <circle className="la-user-exclamation-point__fx-eye" cx="13.32" cy="6.8" r="0.93" fill="currentColor" stroke="none" />
      </g>
      <path className="la-user-exclamation-point__stem" d="M18.988 13v4" />
      <path d="M18.988 21h.01" />
    </svg>
  )
}

export default UserExclamationPointIcon
