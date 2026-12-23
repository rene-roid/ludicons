import { useId, type SVGProps } from 'react'

export interface MailDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unread: the flap swings open while the notification dot lifts; the flap is slapped shut and the dot lands on
// the corner with weight, lighting up solid.
const css = `
.la-mail-dot__fx-lower, .la-mail-dot__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-dot__fx-lower, .la-mail-dot__fx-raised, .la-mail-dot__fx-mouth, .la-mail-dot__fx-lit { opacity: 0; }
.la-mail-dot:hover .la-mail-dot__envelope, .la-mail-dot.la-on .la-mail-dot__envelope { animation: la-mail-dot-jolt 1s both; }
.la-mail-dot:hover .la-mail-dot__fx-lower, .la-mail-dot.la-on .la-mail-dot__fx-lower { animation: la-mail-dot-flap 1s both; }
.la-mail-dot:hover .la-mail-dot__fx-raised, .la-mail-dot.la-on .la-mail-dot__fx-raised { animation: la-mail-dot-raised 1s both; }
.la-mail-dot:hover .la-mail-dot__fx-mouth, .la-mail-dot.la-on .la-mail-dot__fx-mouth { animation: la-mail-dot-mouth 1s both; }
.la-mail-dot:hover .la-mail-dot__dot, .la-mail-dot.la-on .la-mail-dot__dot { animation: la-mail-dot-drop 1s both; }
.la-mail-dot:hover .la-mail-dot__fx-lit, .la-mail-dot.la-on .la-mail-dot__fx-lit { animation: la-mail-dot-light 1s both; }
@keyframes la-mail-dot-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  65% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  66%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-dot-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  60.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-dot-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mail-dot-jolt {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mail-dot-drop {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 52% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { transform: translateY(2px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@keyframes la-mail-dot-light {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  67%, 84% { opacity: 1; animation-timing-function: ease-in-out; }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-dot .la-mail-dot__envelope, .la-mail-dot .la-mail-dot__fx-lower, .la-mail-dot .la-mail-dot__fx-raised, .la-mail-dot .la-mail-dot__fx-mouth, .la-mail-dot .la-mail-dot__dot, .la-mail-dot .la-mail-dot__fx-lit { animation: none !important; } }
`

export function MailDotIcon({ size = 24, animate, className, ...props }: MailDotIconProps) {
  const id = `la-mail-dot-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-dot__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-dot__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M12.674 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4.675" />
        </g>
        <path d="m2 7 9 5.701a2 2 0 0 0 2 0l1.084-.686" />
        <path className="la-mail-dot__fx-lower" d="m2 7 9 5.701a2 2 0 0 0 2 0l1.084-.686" />
        <path className="la-mail-dot__fx-raised" d="m2 7 9-5.701a2 2 0 0 1 2 0l.6.4" />
      </g>
      <g className="la-mail-dot__dot">
        <circle className="la-mail-dot__fx-lit" cx="19" cy="7" r="3" fill="currentColor" />
        <circle cx="19" cy="7" r="3" />
      </g>
    </svg>
  )
}

export default MailDotIcon
