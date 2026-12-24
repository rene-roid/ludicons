import { type SVGProps, useId } from 'react'

export interface MailQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A question comes in: the flap swings open while the question mark is wiped, its hook is written afresh from the
// top, and as the dot drops in under it the flap is slapped shut.
const css = `
.la-mail-question-mark__fx-lower, .la-mail-question-mark__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-question-mark__fx-mouth, .la-mail-question-mark__fx-lower, .la-mail-question-mark__fx-raised { opacity: 0; }
.la-mail-question-mark:hover .la-mail-question-mark__fx-lower, .la-mail-question-mark.la-on .la-mail-question-mark__fx-lower { animation: la-mail-question-mark-fx-lower .88s both, la-mail-question-mark-fx-lower-show .88s steps(1, end) both; }
.la-mail-question-mark:hover .la-mail-question-mark__fx-raised, .la-mail-question-mark.la-on .la-mail-question-mark__fx-raised { animation: la-mail-question-mark-fx-raised .88s both, la-mail-question-mark-fx-raised-show .88s steps(1, end) both; }
.la-mail-question-mark:hover .la-mail-question-mark__fx-mouth, .la-mail-question-mark.la-on .la-mail-question-mark__fx-mouth { animation: la-mail-question-mark-fx-mouth-show .88s steps(1, end) both; }
.la-mail-question-mark:hover .la-mail-question-mark__envelope, .la-mail-question-mark.la-on .la-mail-question-mark__envelope { animation: la-mail-question-mark-envelope .88s both; }
.la-mail-question-mark:hover .la-mail-question-mark__hook, .la-mail-question-mark.la-on .la-mail-question-mark__hook { animation: la-mail-question-mark-hook .88s both, la-mail-question-mark-hook-hide .88s steps(1, end) both; }
.la-mail-question-mark:hover .la-mail-question-mark__dot, .la-mail-question-mark.la-on .la-mail-question-mark__dot { animation: la-mail-question-mark-dot .88s both, la-mail-question-mark-dot-hide .88s steps(1, end) both; }
@keyframes la-mail-question-mark-fx-lower {
  0%, 2.273% { transform: scaleY(.62); animation-timing-function: linear; }
  12.5% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  64.773% { transform: scaleY(.3); animation-timing-function: linear; }
  69.318%, 100% { transform: scaleY(.62); }
}
@keyframes la-mail-question-mark-fx-lower-show {
  0% { opacity: 0; }
  2.273% { opacity: 1; }
  12.5% { opacity: 0; }
  64.773% { opacity: 1; }
  70.455%, 100% { opacity: 0; }
}
@keyframes la-mail-question-mark-fx-raised {
  0%, 12.5% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  23.864%, 54.545% { transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  64.773%, 100% { transform: scaleY(.3); }
}
@keyframes la-mail-question-mark-fx-raised-show {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  64.773%, 100% { opacity: 0; }
}
@keyframes la-mail-question-mark-fx-mouth-show {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  64.773%, 100% { opacity: 0; }
}
@keyframes la-mail-question-mark-envelope {
  0%, 69.318% { transform: none; animation-timing-function: ease-out; }
  73.864% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  90.909%, 100% { transform: none; }
}
@keyframes la-mail-question-mark-hook {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  17.045% { stroke-dasharray: .11 3; stroke-dashoffset: -.94; animation-timing-function: steps(1, end); }
  22.727% { stroke-dasharray: .11 3; stroke-dashoffset: -.94; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  53.409%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-mail-question-mark-hook-hide {
  0% { opacity: 1; }
  17.045% { opacity: 0; }
  22.727%, 100% { opacity: 1; }
}
@keyframes la-mail-question-mark-dot {
  0%, 54.545% { transform: none; animation-timing-function: steps(1, end); }
  54.659% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69.318%, 100% { transform: none; }
}
@keyframes la-mail-question-mark-dot-hide {
  0% { opacity: 1; }
  10.227% { opacity: 0; }
  54.545%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-question-mark .la-mail-question-mark__fx-lower, .la-mail-question-mark .la-mail-question-mark__fx-raised, .la-mail-question-mark .la-mail-question-mark__fx-mouth, .la-mail-question-mark .la-mail-question-mark__envelope, .la-mail-question-mark .la-mail-question-mark__hook, .la-mail-question-mark .la-mail-question-mark__dot { animation: none !important; } }
`

export function MailQuestionMarkIcon({ size = 24, animate, className, ...props }: MailQuestionMarkIconProps) {
  const id = `la-mail-question-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-mail-question-mark__fx-mouth" d="M0 0h24v7H0z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-question-mark__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 10.35V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12.3" />
        </g>
        <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
        <path className="la-mail-question-mark__fx-lower" d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
        <path className="la-mail-question-mark__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <path className="la-mail-question-mark__hook" pathLength={1} d="M20 18.5c.5-1 2-1 2-2.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
      <path className="la-mail-question-mark__dot" d="M20 22h.01" />
    </svg>
  )
}

export default MailQuestionMarkIcon
