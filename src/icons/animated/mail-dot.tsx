import { useId, type SVGProps } from 'react'

export interface MailDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unread: the flap swings open while the notification dot lifts; the flap closes and the dot comes back to its
// corner, solid for a moment.
const css = `
.la-mail-dot__fx-lit { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-mail-dot:hover .la-mail-dot__dot, .la-mail-dot.la-on .la-mail-dot__dot { animation: la-mail-dot-drop 1s both; }
.la-mail-dot:hover .la-mail-dot__fx-lit, .la-mail-dot.la-on .la-mail-dot__fx-lit { animation: la-mail-dot-light 1s both; }
.la-mail-dot .la-mail-dot__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-dot .la-mail-dot__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-dot:hover .la-mail-dot__fx-lid, .la-mail-dot.la-on .la-mail-dot__fx-lid { animation: la-mail-dot-lid 1s both; }
.la-mail-dot:hover .la-mail-dot__fx-fold, .la-mail-dot.la-on .la-mail-dot__fx-fold { animation: la-mail-dot-fold 1s both; }
@keyframes la-mail-dot-lid {
  0%, 3% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  23%, 54% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  78% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  79%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-dot-fold {
  0%, 3% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  23%, 54% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  78%, 100% { transform: scaleX(0); }
}
@keyframes la-mail-dot-drop {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 52% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { transform: translateY(2px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@keyframes la-mail-dot-light {
  0%, 60% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  74%, 80% { transform: scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-mail-dot .la-mail-dot__dot, .la-mail-dot .la-mail-dot__fx-lit, .la-mail-dot .la-mail-dot__fx-lid, .la-mail-dot .la-mail-dot__fx-fold { animation: none !important; } }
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
          <rect className="la-mail-dot__fx-fold" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-lid`}>
          <path className="la-mail-dot__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#${id}-mouth)`}>
          <path d="M12.674 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4.675" />
        </g>
        <path d="m2 7 9 5.701a2 2 0 0 0 2 0l1.084-.686" />
        <g clipPath={`url(#${id}-lid)`}>
          <path className="la-mail-dot__fx-lid" d="m2 7 9-5.701a2 2 0 0 1 2 0l.6.4" />
        </g>
      </g>
      <g className="la-mail-dot__dot">
        <circle className="la-mail-dot__fx-lit" cx="19" cy="7" r="3" fill="currentColor" />
        <circle cx="19" cy="7" r="3" />
      </g>
    </svg>
  )
}

export default MailDotIcon
