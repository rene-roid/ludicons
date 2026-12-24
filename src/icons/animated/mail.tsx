import { type SVGProps, useId } from 'react'

export interface MailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New mail: the flap swings open and a written letter rises out of the envelope, stands there to be read and slides
// back in, and the flap is slapped shut on it.
const css = `
.la-mail__fx-lower, .la-mail__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail__fx-mouth, .la-mail__fx-letter, .la-mail__fx-lower, .la-mail__fx-raised { opacity: 0; }
.la-mail:hover .la-mail__fx-lower, .la-mail.la-on .la-mail__fx-lower { animation: la-mail-fx-lower 1.05s both, la-mail-fx-lower-show 1.05s steps(1, end) both; }
.la-mail:hover .la-mail__fx-raised, .la-mail.la-on .la-mail__fx-raised { animation: la-mail-fx-raised 1.05s both, la-mail-fx-raised-show 1.05s steps(1, end) both; }
.la-mail:hover .la-mail__fx-mouth, .la-mail.la-on .la-mail__fx-mouth { animation: la-mail-fx-mouth-show 1.05s steps(1, end) both; }
.la-mail:hover .la-mail__envelope, .la-mail.la-on .la-mail__envelope { animation: la-mail-envelope 1.05s both; }
.la-mail:hover .la-mail__fx-letter, .la-mail.la-on .la-mail__fx-letter { animation: la-mail-fx-letter 1.05s both, la-mail-fx-letter-show 1.05s steps(1, end) both; }
@keyframes la-mail-fx-lower {
  0%, 1.905% { transform: scaleY(.62); animation-timing-function: linear; }
  10.476% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  79.048% { transform: scaleY(.3); animation-timing-function: linear; }
  82.857%, 100% { transform: scaleY(.62); }
}
@keyframes la-mail-fx-lower-show {
  0% { opacity: 0; }
  1.905% { opacity: 1; }
  10.476% { opacity: 0; }
  79.048% { opacity: 1; }
  83.81%, 100% { opacity: 0; }
}
@keyframes la-mail-fx-raised {
  0%, 10.476% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  20%, 70.476% { transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  79.048%, 100% { transform: scaleY(.3); }
}
@keyframes la-mail-fx-raised-show {
  0% { opacity: 0; }
  10.476% { opacity: 1; }
  79.048%, 100% { opacity: 0; }
}
@keyframes la-mail-fx-mouth-show {
  0% { opacity: 0; }
  10.476% { opacity: 1; }
  79.048%, 100% { opacity: 0; }
}
@keyframes la-mail-envelope {
  0%, 82.857% { transform: none; animation-timing-function: ease-out; }
  86.667% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  100.952%, 100% { transform: none; }
}
@keyframes la-mail-fx-letter {
  0%, 11.429% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.381%, 57.143% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  75.238% { transform: translateY(12px); animation-timing-function: steps(1, end); }
  76.19%, 100% { transform: none; }
}
@keyframes la-mail-fx-letter-show {
  0% { opacity: 0; }
  10.476% { opacity: 1; }
  76.19%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail .la-mail__fx-lower, .la-mail .la-mail__fx-raised, .la-mail .la-mail__fx-mouth, .la-mail .la-mail__envelope, .la-mail .la-mail__fx-letter { animation: none !important; } }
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
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-mail__fx-mouth" d="M0 0h24v7H0z" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-pocket`}><path d="M0 0h24v3.2l-10.4 6.7a3 3 0 0 1-3.2 0L0 3.2z" /></clipPath>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-mail__fx-letter" d="M6 24V3.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V24z" fill="#000" stroke="#000" strokeWidth="3" />
        </mask>
      </defs>
      <g className="la-mail__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </g>
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <path className="la-mail__fx-lower" d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <g mask={`url(#${id}-behind)`}>
          <path className="la-mail__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
        <g clipPath={`url(#${id}-pocket)`}>
          <path className="la-mail__fx-letter" fillRule="evenodd" d="M6 24V3.2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V24zM8.6 3.7v1.7h6.8V3.7zM8.6 6.9v1.7h4.2V6.9z" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MailIcon
