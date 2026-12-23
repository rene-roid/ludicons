import { useId, type SVGProps } from 'react'

export interface MailXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: the flap swings open while the X is lifted off tilted; the flap is slapped shut and the X is slammed
// down with it, which knocks the envelope down.
const css = `
.la-mail-x__fx-lower, .la-mail-x__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-x__fx-lower, .la-mail-x__fx-raised, .la-mail-x__fx-mouth { opacity: 0; }
.la-mail-x__x { transform-box: fill-box; transform-origin: center; }
.la-mail-x:hover .la-mail-x__envelope, .la-mail-x.la-on .la-mail-x__envelope { animation: la-mail-x-jolt 1s both; }
.la-mail-x:hover .la-mail-x__fx-lower, .la-mail-x.la-on .la-mail-x__fx-lower { animation: la-mail-x-flap 1s both; }
.la-mail-x:hover .la-mail-x__fx-raised, .la-mail-x.la-on .la-mail-x__fx-raised { animation: la-mail-x-raised 1s both; }
.la-mail-x:hover .la-mail-x__fx-mouth, .la-mail-x.la-on .la-mail-x__fx-mouth { animation: la-mail-x-mouth 1s both; }
.la-mail-x:hover .la-mail-x__x, .la-mail-x.la-on .la-mail-x__x { animation: la-mail-x-slam 1s both; }
@keyframes la-mail-x-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  65% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-x-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  60.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-x-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mail-x-jolt {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mail-x-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 52% { transform: translate(-7px, -11.5px) rotate(-15deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { transform: translateY(1.2px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-x .la-mail-x__envelope, .la-mail-x .la-mail-x__fx-lower, .la-mail-x .la-mail-x__fx-raised, .la-mail-x .la-mail-x__fx-mouth, .la-mail-x .la-mail-x__x { animation: none !important; } }
`

export function MailXIcon({ size = 24, animate, className, ...props }: MailXIconProps) {
  const id = `la-mail-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-x__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-x__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 12.532V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.792" />
        </g>
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <path className="la-mail-x__fx-lower" d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <path className="la-mail-x__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <g className="la-mail-x__x">
        <path d="m16.5 16.5 5 5" />
        <path d="m21.5 16.5-5 5" />
      </g>
    </svg>
  )
}

export default MailXIcon
