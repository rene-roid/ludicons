import { useId, type SVGProps } from 'react'

export interface MailBadgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sealed with a rosette: the seal is lifted and the flap swings open; the flap closes and the seal is set back in its
// place, solid like a medal for a moment.
const css = `
.la-mail-badge__seal { transform-box: view-box; transform-origin: 19px 14px; }
.la-mail-badge .la-mail-badge__fx-gold { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-mail-badge:hover .la-mail-badge__fx-gold, .la-mail-badge.la-on .la-mail-badge__fx-gold { animation: la-mail-badge-gold 1s both; }
.la-mail-badge:hover .la-mail-badge__seal, .la-mail-badge.la-on .la-mail-badge__seal { animation: la-mail-badge-stamp 1s both; }
.la-mail-badge .la-mail-badge__fx-lid { opacity: 0; transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-badge .la-mail-badge__fx-fold { transform-box: view-box; transform-origin: 12px 7px; transform: scale(0); }
.la-mail-badge:hover .la-mail-badge__fx-lid, .la-mail-badge.la-on .la-mail-badge__fx-lid { animation: la-mail-badge-lid 1s both; }
.la-mail-badge:hover .la-mail-badge__fx-fold, .la-mail-badge.la-on .la-mail-badge__fx-fold { animation: la-mail-badge-fold 1s both; }
@keyframes la-mail-badge-lid {
  0%, 3% { opacity: 1; transform: scaleY(.52); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  23%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  74% { opacity: 1; transform: scaleY(.52); animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; transform: scaleY(.52); }
}
@keyframes la-mail-badge-fold {
  0%, 3% { transform: scaleX(0); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  23%, 52% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  74%, 100% { transform: scaleX(0); }
}
@keyframes la-mail-badge-stamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 52% { transform: translate(-.8px, -3.2px) rotate(-10deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { transform: translateY(1px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@keyframes la-mail-badge-gold {
  0%, 58% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  72%, 80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-mail-badge .la-mail-badge__seal, .la-mail-badge .la-mail-badge__fx-gold, .la-mail-badge .la-mail-badge__fx-lid, .la-mail-badge .la-mail-badge__fx-fold { animation: none !important; } }
`

export function MailBadgeIcon({ size = 24, animate, className, ...props }: MailBadgeIconProps) {
  const id = `la-mail-badge-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-badge${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-badge__fx-fold" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-lid`}>
          <path className="la-mail-badge__fx-fold" d="M0-6h24v15H0z" />
        </clipPath>
      </defs>
      <g>
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 7.7V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.25" />
        </g>
        <path d="M12 12.996a1.94 1.94 0 0 1-1.03-.296L2 7" />
        <g clipPath={`url(#${id}-lid)`}>
          <path className="la-mail-badge__fx-lid" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
      </g>
      <g className="la-mail-badge__seal">
        <path d="m20.69 16.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" />
        <circle cx="19" cy="14" r="3" />
        <path className="la-mail-badge__fx-gold" fill="currentColor" stroke="none" fillRule="evenodd" d="M19 10.5a3.5 3.5 0 0 1 0 7 3.5 3.5 0 0 1 0-7zm0 2.5a1 1 0 0 0 0 2 1 1 0 0 0 0-2z" />
        <path className="la-mail-badge__fx-gold" fill="currentColor" d="m17.3 17.2-1.1 4.6 2.8-1.2 2.8 1.2-1.1-4.6z" />
      </g>
    </svg>
  )
}

export default MailBadgeIcon
