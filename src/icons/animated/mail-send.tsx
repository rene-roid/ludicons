import { useId, type SVGProps } from 'react'

export interface MailSendIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent: the plane draws back and shoots off to the upper right as the flap swings open; the next one is taken out of
// the envelope and slides down into place, and the flap comes down shut.
const css = `
.la-mail-send { overflow: visible; }
.la-mail-send__plane { transform-box: fill-box; transform-origin: center; }
.la-mail-send:hover .la-mail-send__plane, .la-mail-send.la-on .la-mail-send__plane { animation: la-mail-send-fly 1.1s both; }
.la-mail-send .la-mail-send__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-send .la-mail-send__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-send:hover .la-mail-send__fx-lid, .la-mail-send.la-on .la-mail-send__fx-lid { animation: la-mail-send-lid 1.1s both; }
.la-mail-send:hover .la-mail-send__fx-fold, .la-mail-send.la-on .la-mail-send__fx-fold { animation: la-mail-send-fold 1.1s both; }
@keyframes la-mail-send-lid {
  0%, 3.64% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  22.73%, 65.45% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  86.36% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  87.27%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-send-fold {
  0%, 3.64% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  22.73%, 65.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  86.36%, 100% { transform: scaleX(0); }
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
@media (prefers-reduced-motion: reduce) { .la-mail-send .la-mail-send__plane, .la-mail-send .la-mail-send__fx-lid, .la-mail-send .la-mail-send__fx-fold { animation: none !important; } }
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
          <rect className="la-mail-send__fx-fold" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-lid`}>
          <path className="la-mail-send__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 10V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6.93" />
        </g>
        <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7" />
        <g clipPath={`url(#${id}-lid)`}>
          <path className="la-mail-send__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
      </g>
      <path className="la-mail-send__plane" d="M21.317 14.035a.5.5 0 0 1 .649.647l-2.75 7a.5.5 0 0 1-.928.01l-1.012-2.428a1 1 0 0 0-.54-.54l-2.427-1.008a.5.5 0 0 1 .008-.927z" />
    </svg>
  )
}

export default MailSendIcon
