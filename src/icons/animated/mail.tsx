import { type SVGProps, useId } from 'react'

export interface MailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// New mail: the flap swings open and a written letter rises out of the envelope, stands there to be read and slides
// back in, and the flap comes down shut on it.
const css = `
.la-mail__fx-letter { opacity: 0; }
.la-mail:hover .la-mail__fx-letter, .la-mail.la-on .la-mail__fx-letter { animation: la-mail-fx-letter 1.05s both, la-mail-fx-letter-show 1.05s steps(1, end) both; }
.la-mail .la-mail__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail .la-mail__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail:hover .la-mail__fx-lid, .la-mail.la-on .la-mail__fx-lid { animation: la-mail-lid 1.05s both; }
.la-mail:hover .la-mail__fx-fold, .la-mail.la-on .la-mail__fx-fold { animation: la-mail-fold 1.05s both; }
@keyframes la-mail-lid {
  0%, 2.86% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  21.9%, 66.67% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  87.62% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  88.57%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-fold {
  0%, 2.86% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  21.9%, 66.67% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  87.62%, 100% { transform: scaleX(0); }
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
@media (prefers-reduced-motion: reduce) { .la-mail .la-mail__fx-letter, .la-mail .la-mail__fx-lid, .la-mail .la-mail__fx-fold { animation: none !important; } }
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
          <path className="la-mail__fx-fold" d="M0 0h24v7H0z" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-pocket`}><path d="M0 0h24v3.2l-10.4 6.7a3 3 0 0 1-3.2 0L0 3.2z" /></clipPath>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M0 0h24v24H0z" fill="#fff" stroke="none" />
          <path className="la-mail__fx-letter" d="M6 24V3.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V24z" fill="#000" stroke="#000" strokeWidth="3" />
        </mask>
        <clipPath id={`${id}-lid`}>
          <path className="la-mail__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#${id}-mouth)`}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </g>
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <g mask={`url(#${id}-behind)`}>
          <g clipPath={`url(#${id}-lid)`}>
            <path className="la-mail__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
          </g>
        </g>
        <g clipPath={`url(#${id}-pocket)`}>
          <path className="la-mail__fx-letter" fillRule="evenodd" d="M6 24V3.2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V24zM8.6 3.7v1.7h6.8V3.7zM8.6 6.9v1.7h4.2V6.9z" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MailIcon
