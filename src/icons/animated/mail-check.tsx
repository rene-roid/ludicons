import { useId, type SVGProps } from 'react'

export interface MailCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Read: the flap swings open while the tick is drawn back; as the flap is slapped shut the tick flicks out.
const css = `
.la-mail-check__fx-lower, .la-mail-check__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-check__fx-lower, .la-mail-check__fx-raised, .la-mail-check__fx-mouth { opacity: 0; }
.la-mail-check:hover .la-mail-check__envelope, .la-mail-check.la-on .la-mail-check__envelope { animation: la-mail-check-jolt 1s both; }
.la-mail-check:hover .la-mail-check__fx-lower, .la-mail-check.la-on .la-mail-check__fx-lower { animation: la-mail-check-flap 1s both; }
.la-mail-check:hover .la-mail-check__fx-raised, .la-mail-check.la-on .la-mail-check__fx-raised { animation: la-mail-check-raised 1s both; }
.la-mail-check:hover .la-mail-check__fx-mouth, .la-mail-check.la-on .la-mail-check__fx-mouth { animation: la-mail-check-mouth 1s both; }
.la-mail-check:hover .la-mail-check__check, .la-mail-check.la-on .la-mail-check__check { animation: la-mail-check-tick 1s both; }
@keyframes la-mail-check-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  65% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-check-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  60.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-check-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mail-check-jolt {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mail-check-tick {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 55% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-check .la-mail-check__envelope, .la-mail-check .la-mail-check__fx-lower, .la-mail-check .la-mail-check__fx-raised, .la-mail-check .la-mail-check__fx-mouth, .la-mail-check .la-mail-check__check { animation: none !important; } }
`

export function MailCheckIcon({ size = 24, animate, className, ...props }: MailCheckIconProps) {
  const id = `la-mail-check-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-check__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-check__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-check__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-check__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <path className="la-mail-check__check" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default MailCheckIcon
