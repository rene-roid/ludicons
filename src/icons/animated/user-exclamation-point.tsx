import type { SVGProps } from 'react'

export interface UserExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Startled: the exclamation mark crouches onto its dot and leaps to attention beside the person's ear; they jump and
// lean away from it, and settle back once it has come down with a stamp.
const css = `
.la-user-exclamation-point .la-user-exclamation-point__stem { transform-box: view-box; transform-origin: 18.988px 17px; }
.la-user-exclamation-point .la-user-exclamation-point__head { transform-box: view-box; transform-origin: 12px 21px; }
.la-user-exclamation-point .la-user-exclamation-point__body { transform-box: view-box; transform-origin: 12px 21px; }
.la-user-exclamation-point:hover .la-user-exclamation-point__mark, .la-user-exclamation-point.la-on .la-user-exclamation-point__mark { animation: la-user-exclamation-point-leap 1.1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__stem, .la-user-exclamation-point.la-on .la-user-exclamation-point__stem { animation: la-user-exclamation-point-crouch 1.1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__head, .la-user-exclamation-point.la-on .la-user-exclamation-point__head { animation: la-user-exclamation-point-shy 1.1s both; }
.la-user-exclamation-point:hover .la-user-exclamation-point__body, .la-user-exclamation-point.la-on .la-user-exclamation-point__body { animation: la-user-exclamation-point-jump 1.1s both; }
@keyframes la-user-exclamation-point-leap {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 46% { transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { transform: none; }
}
@keyframes la-user-exclamation-point-crouch {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 20% { transform: scaleY(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28%, 58% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: scaleY(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-user-exclamation-point-shy {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 58% { transform: translateY(-1.2px) rotate(-17deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-user-exclamation-point-jump {
  0%, 24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38%, 48% { transform: translateY(-1.2px) rotate(-5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-user-exclamation-point .la-user-exclamation-point__mark, .la-user-exclamation-point .la-user-exclamation-point__stem, .la-user-exclamation-point .la-user-exclamation-point__head, .la-user-exclamation-point .la-user-exclamation-point__body { animation: none !important; } }
`

export function UserExclamationPointIcon({ size = 24, animate, className, ...props }: UserExclamationPointIconProps) {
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
      <path className="la-user-exclamation-point__body" d="M15 15H9a4 4 0 0 0-4 4v2" />
      <circle className="la-user-exclamation-point__head" cx="12" cy="7" r="4" />
      <g className="la-user-exclamation-point__mark">
        <path className="la-user-exclamation-point__stem" d="M18.988 13v4" />
        <path d="M18.988 21h.01" />
      </g>
    </svg>
  )
}

export default UserExclamationPointIcon
