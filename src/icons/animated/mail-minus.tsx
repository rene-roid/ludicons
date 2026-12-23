import { useId, type SVGProps } from 'react'

export interface MailMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Taken out: the flap swings open, the minus reaches into its mouth and is pulled back out along its own line as
// the flap is slapped shut.
const css = `
.la-mail-minus__fx-lower, .la-mail-minus__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-minus__fx-lower, .la-mail-minus__fx-raised, .la-mail-minus__fx-mouth { opacity: 0; }
.la-mail-minus:hover .la-mail-minus__envelope, .la-mail-minus.la-on .la-mail-minus__envelope { animation: la-mail-minus-jolt 1s both; }
.la-mail-minus:hover .la-mail-minus__fx-lower, .la-mail-minus.la-on .la-mail-minus__fx-lower { animation: la-mail-minus-flap 1s both; }
.la-mail-minus:hover .la-mail-minus__fx-raised, .la-mail-minus.la-on .la-mail-minus__fx-raised { animation: la-mail-minus-raised 1s both; }
.la-mail-minus:hover .la-mail-minus__fx-mouth, .la-mail-minus.la-on .la-mail-minus__fx-mouth { animation: la-mail-minus-mouth 1s both; }
.la-mail-minus:hover .la-mail-minus__minus, .la-mail-minus.la-on .la-mail-minus__minus { animation: la-mail-minus-reach 1s both; }
@keyframes la-mail-minus-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  65% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-minus-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  60.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-minus-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mail-minus-jolt {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mail-minus-reach {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  30% { transform: translate(-9.5px, -11.5px); animation-timing-function: ease-in-out; }
  51% { transform: translate(-5px, -11.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-minus .la-mail-minus__envelope, .la-mail-minus .la-mail-minus__fx-lower, .la-mail-minus .la-mail-minus__fx-raised, .la-mail-minus .la-mail-minus__fx-mouth, .la-mail-minus .la-mail-minus__minus { animation: none !important; } }
`

export function MailMinusIcon({ size = 24, animate, className, ...props }: MailMinusIconProps) {
  const id = `la-mail-minus-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-minus__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-minus__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-minus__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-minus__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <path className="la-mail-minus__minus" d="M16 19h6" />
    </svg>
  )
}

export default MailMinusIcon
