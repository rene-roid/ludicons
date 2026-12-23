import { useId, type SVGProps } from 'react'

export interface MailPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something is added: the plus is pushed up into the envelope and the flap bursts open to let it in; the flap is
// slapped shut and the plus is back at its corner.
const css = `
.la-mail-plus__fx-lower, .la-mail-plus__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-plus__fx-lower, .la-mail-plus__fx-raised, .la-mail-plus__fx-mouth { opacity: 0; }
.la-mail-plus:hover .la-mail-plus__envelope, .la-mail-plus.la-on .la-mail-plus__envelope { animation: la-mail-plus-jolt 1s both; }
.la-mail-plus:hover .la-mail-plus__fx-lower, .la-mail-plus.la-on .la-mail-plus__fx-lower { animation: la-mail-plus-flap 1s both; }
.la-mail-plus:hover .la-mail-plus__fx-raised, .la-mail-plus.la-on .la-mail-plus__fx-raised { animation: la-mail-plus-raised 1s both; }
.la-mail-plus:hover .la-mail-plus__fx-mouth, .la-mail-plus.la-on .la-mail-plus__fx-mouth { animation: la-mail-plus-mouth 1s both; }
.la-mail-plus:hover .la-mail-plus__plus, .la-mail-plus.la-on .la-mail-plus__plus { animation: la-mail-plus-add 1s both; }
@keyframes la-mail-plus-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  65% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-plus-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  60.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-plus-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mail-plus-jolt {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mail-plus-add {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 50% { transform: translate(-7px, -11.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-plus .la-mail-plus__envelope, .la-mail-plus .la-mail-plus__fx-lower, .la-mail-plus .la-mail-plus__fx-raised, .la-mail-plus .la-mail-plus__fx-mouth, .la-mail-plus .la-mail-plus__plus { animation: none !important; } }
`

export function MailPlusIcon({ size = 24, animate, className, ...props }: MailPlusIconProps) {
  const id = `la-mail-plus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-plus__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-plus__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-plus__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-plus__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <g className="la-mail-plus__plus">
        <path d="M19 16v6" />
        <path d="M16 19h6" />
      </g>
    </svg>
  )
}

export default MailPlusIcon
