import { useId, type SVGProps } from 'react'

export interface MailExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Urgent: the flap flies open and the ! stands up and shakes about its dot like an alarm; it stops as the flap
// is slapped shut.
const css = `
.la-mail-exclamation-point__fx-lower, .la-mail-exclamation-point__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-exclamation-point__fx-lower, .la-mail-exclamation-point__fx-raised, .la-mail-exclamation-point__fx-mouth { opacity: 0; }
.la-mail-exclamation-point__mark { transform-box: view-box; transform-origin: 20px 22px; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__envelope, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__envelope { animation: la-mail-exclamation-point-jolt 1.1s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-lower, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-lower { animation: la-mail-exclamation-point-flap 1.1s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-raised, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-raised { animation: la-mail-exclamation-point-raised 1.1s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-mouth, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-mouth { animation: la-mail-exclamation-point-mouth 1.1s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__mark, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__mark { animation: la-mail-exclamation-point-alarm 1.1s both; }
@keyframes la-mail-exclamation-point-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  72% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  73%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-exclamation-point-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 62% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  68.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-exclamation-point-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; }
}
@keyframes la-mail-exclamation-point-jolt {
  0%, 72% { transform: none; animation-timing-function: ease-out; }
  76% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-mail-exclamation-point-alarm {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14% { transform: rotate(-22deg); animation-timing-function: ease-in-out; }
  26% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  38% { transform: rotate(-22deg); animation-timing-function: ease-in-out; }
  50% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  62% { transform: rotate(-22deg); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-exclamation-point .la-mail-exclamation-point__envelope, .la-mail-exclamation-point .la-mail-exclamation-point__fx-lower, .la-mail-exclamation-point .la-mail-exclamation-point__fx-raised, .la-mail-exclamation-point .la-mail-exclamation-point__fx-mouth, .la-mail-exclamation-point .la-mail-exclamation-point__mark { animation: none !important; } }
`

export function MailExclamationPointIcon({ size = 24, animate, className, ...props }: MailExclamationPointIconProps) {
  const id = `la-mail-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-exclamation-point__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-exclamation-point__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-exclamation-point__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-exclamation-point__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <g className="la-mail-exclamation-point__mark">
        <path d="M20 14v4" />
        <path d="M20 22v.01" />
      </g>
    </svg>
  )
}

export default MailExclamationPointIcon
