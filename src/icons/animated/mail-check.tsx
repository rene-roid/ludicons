import { useId, type SVGProps } from 'react'

export interface MailCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Read: the flap swings open while the tick is drawn in, the tick is flicked out again beside the envelope, and the
// flap comes down on it.
const css = `
.la-mail-check .la-mail-check__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-check .la-mail-check__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-check:hover .la-mail-check__fx-lid, .la-mail-check.la-on .la-mail-check__fx-lid { animation: la-mail-check-lid 1.05s both; }
.la-mail-check:hover .la-mail-check__fx-fold, .la-mail-check.la-on .la-mail-check__fx-fold { animation: la-mail-check-fold 1.05s both; }
.la-mail-check:hover .la-mail-check__tick, .la-mail-check.la-on .la-mail-check__tick { animation: la-mail-check-tick 1.05s both; }
@keyframes la-mail-check-lid {
  0%, 2.86% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9%, 62.86% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84.76% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  85.71%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-check-fold {
  0%, 2.86% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.9%, 62.86% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84.76%, 100% { transform: scaleX(0); }
}
@keyframes la-mail-check-tick {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.9%, 34.29% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .58; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.33%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-check .la-mail-check__fx-lid, .la-mail-check .la-mail-check__fx-fold, .la-mail-check .la-mail-check__tick { animation: none !important; } }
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
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-mail-check__fx-fold" d="M0 0h24v7H0z" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-lid`}>
          <path className="la-mail-check__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g mask={`url(#${id}-mouth)`}>
        <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
      </g>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      <g clipPath={`url(#${id}-lid)`}>
        <path className="la-mail-check__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <path className="la-mail-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default MailCheckIcon
