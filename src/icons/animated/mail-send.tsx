import { useId, type SVGProps } from 'react'

export interface MailSendIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent: the plane draws back and shoots off to the upper right as the flap swings open; the next one is taken
// out of the envelope and slides down into place, and the flap is slapped shut.
const css = `
.la-mail-send { overflow: visible; }
.la-mail-send__fx-lower, .la-mail-send__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-send__fx-lower, .la-mail-send__fx-raised, .la-mail-send__fx-mouth { opacity: 0; }
.la-mail-send__plane { transform-box: fill-box; transform-origin: center; }
.la-mail-send:hover .la-mail-send__envelope, .la-mail-send.la-on .la-mail-send__envelope { animation: la-mail-send-jolt 1.1s both; }
.la-mail-send:hover .la-mail-send__fx-lower, .la-mail-send.la-on .la-mail-send__fx-lower { animation: la-mail-send-flap 1.1s both; }
.la-mail-send:hover .la-mail-send__fx-raised, .la-mail-send.la-on .la-mail-send__fx-raised { animation: la-mail-send-raised 1.1s both; }
.la-mail-send:hover .la-mail-send__fx-mouth, .la-mail-send.la-on .la-mail-send__fx-mouth { animation: la-mail-send-mouth 1.1s both; }
.la-mail-send:hover .la-mail-send__plane, .la-mail-send.la-on .la-mail-send__plane { animation: la-mail-send-fly 1.1s both; }
@keyframes la-mail-send-flap {
  0%, 3% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.1% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  72% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  73%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-send-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 62% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  68.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-send-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; }
}
@keyframes la-mail-send-jolt {
  0%, 72% { transform: none; animation-timing-function: ease-out; }
  76% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-mail-send-fly {
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  10% { opacity: 1; transform: translate(-1.5px, .8px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  29% { opacity: 1; transform: translate(10px, -22px); animation-timing-function: steps(1, end); }
  29.1% { opacity: 0; transform: translate(-6px, -10.5px) scale(.3); animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: translate(-6px, -10.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46%, 52% { opacity: 1; transform: translate(-6px, -10.5px) scale(.7); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  80%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-send .la-mail-send__envelope, .la-mail-send .la-mail-send__fx-lower, .la-mail-send .la-mail-send__fx-raised, .la-mail-send .la-mail-send__fx-mouth, .la-mail-send .la-mail-send__plane { animation: none !important; } }
`

export function MailSendIcon({ size = 24, animate, className, ...props }: MailSendIconProps) {
  const id = `la-mail-send-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-send${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-send__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-send__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.93" />
        </g>
        <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
        <path className="la-mail-send__fx-lower" d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
        <path className="la-mail-send__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <path className="la-mail-send__plane" d="M21.317 14.035a.5.5 0 0 1 .649.647l-2.75 7a.5.5 0 0 1-.928.01l-1.012-2.428a1 1 0 0 0-.54-.54l-2.427-1.008a.5.5 0 0 1 .008-.927z" />
    </svg>
  )
}

export default MailSendIcon
