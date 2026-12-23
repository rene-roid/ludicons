import { useId, type SVGProps } from 'react'

export interface MailQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is in here? The flap swings open and the question mark snaps into an exclamation mark: "oh!" Then the flap is slapped shut
// and it is a question again.
const css = `
.la-mail-question-mark__fx-lower, .la-mail-question-mark__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-question-mark__fx-lower, .la-mail-question-mark__fx-raised, .la-mail-question-mark__fx-mouth { opacity: 0; }
.la-mail-question-mark__fx-stem { opacity: 0; }
.la-mail-question-mark:hover .la-mail-question-mark__envelope, .la-mail-question-mark.la-on .la-mail-question-mark__envelope { animation: la-mail-question-mark-jolt 1s both; }
.la-mail-question-mark:hover .la-mail-question-mark__fx-lower, .la-mail-question-mark.la-on .la-mail-question-mark__fx-lower { animation: la-mail-question-mark-flap 1s both; }
.la-mail-question-mark:hover .la-mail-question-mark__fx-raised, .la-mail-question-mark.la-on .la-mail-question-mark__fx-raised { animation: la-mail-question-mark-raised 1s both; }
.la-mail-question-mark:hover .la-mail-question-mark__fx-mouth, .la-mail-question-mark.la-on .la-mail-question-mark__fx-mouth { animation: la-mail-question-mark-mouth 1s both; }
.la-mail-question-mark:hover .la-mail-question-mark__hook, .la-mail-question-mark.la-on .la-mail-question-mark__hook { animation: la-mail-question-mark-hook 1s both; }
.la-mail-question-mark:hover .la-mail-question-mark__fx-stem, .la-mail-question-mark.la-on .la-mail-question-mark__fx-stem { animation: la-mail-question-mark-stem 1s both; }
@keyframes la-mail-question-mark-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  65% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-question-mark-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  60.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-question-mark-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mail-question-mark-jolt {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mail-question-mark-hook {
  0%, 6% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  16.1% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  66% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mail-question-mark-stem {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 58% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  66.1%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-question-mark .la-mail-question-mark__envelope, .la-mail-question-mark .la-mail-question-mark__fx-lower, .la-mail-question-mark .la-mail-question-mark__fx-raised, .la-mail-question-mark .la-mail-question-mark__fx-mouth, .la-mail-question-mark .la-mail-question-mark__hook, .la-mail-question-mark .la-mail-question-mark__fx-stem { animation: none !important; } }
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
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-question-mark__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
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
      <path className="la-mail-question-mark__fx-stem" pathLength={1} d="M20 18.5v-5" />
      <path d="M20 22h.01" />
    </svg>
  )
}

export default MailQuestionMarkIcon
