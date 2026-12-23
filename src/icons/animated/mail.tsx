import { useId, type SVGProps } from 'react'

export interface MailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened and sealed again: the flap swings up on its hinge and the envelope stands wide open for a beat, then
// the flap is slapped shut and the envelope drops with the blow.
const css = `
.la-mail__fx-lower, .la-mail__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail__fx-lower, .la-mail__fx-raised, .la-mail__fx-mouth { opacity: 0; }
.la-mail:hover .la-mail__envelope, .la-mail.la-on .la-mail__envelope { animation: la-mail-jolt .9s both; }
.la-mail:hover .la-mail__fx-lower, .la-mail.la-on .la-mail__fx-lower { animation: la-mail-flap .9s both; }
.la-mail:hover .la-mail__fx-raised, .la-mail.la-on .la-mail__fx-raised { animation: la-mail-raised .9s both; }
.la-mail:hover .la-mail__fx-mouth, .la-mail.la-on .la-mail__fx-mouth { animation: la-mail-mouth .9s both; }
@keyframes la-mail-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  14% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  14.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  65% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  69% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  14.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  28%, 56% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  64.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.1% { opacity: 1; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 0; }
}
@keyframes la-mail-jolt {
  0%, 69% { transform: none; animation-timing-function: ease-out; }
  73% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  89%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail .la-mail__envelope, .la-mail .la-mail__fx-lower, .la-mail .la-mail__fx-raised, .la-mail .la-mail__fx-mouth { animation: none !important; } }
`

export function MailIcon({ size = 24, animate, className, ...props }: MailIconProps) {
  const id = `la-mail-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </g>
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <path className="la-mail__fx-lower" d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <path className="la-mail__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
    </svg>
  )
}

export default MailIcon
