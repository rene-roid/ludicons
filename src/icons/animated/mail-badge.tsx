import { useId, type SVGProps } from 'react'

export interface MailBadgeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sealed with a rosette: the seal is peeled off to one side and the flap swings open; the flap is slapped shut
// and the seal is stamped back over it, which knocks the envelope down, and shines solid like a medal.
const css = `
.la-mail-badge__flap, .la-mail-badge__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-badge__fx-raised, .la-mail-badge__fx-mouth { opacity: 0; }
.la-mail-badge__seal { transform-box: view-box; transform-origin: 19px 14px; }
.la-mail-badge:hover .la-mail-badge__envelope, .la-mail-badge.la-on .la-mail-badge__envelope { animation: la-mail-badge-jolt 1s both; }
.la-mail-badge:hover .la-mail-badge__flap, .la-mail-badge.la-on .la-mail-badge__flap { animation: la-mail-badge-flap 1s both; }
.la-mail-badge:hover .la-mail-badge__fx-raised, .la-mail-badge.la-on .la-mail-badge__fx-raised { animation: la-mail-badge-raised 1s both; }
.la-mail-badge:hover .la-mail-badge__fx-mouth, .la-mail-badge.la-on .la-mail-badge__fx-mouth { animation: la-mail-badge-mouth 1s both; }
.la-mail-badge .la-mail-badge__fx-gold { opacity: 0; }
.la-mail-badge:hover .la-mail-badge__fx-gold, .la-mail-badge.la-on .la-mail-badge__fx-gold { animation: la-mail-badge-gold 1s both; }
.la-mail-badge:hover .la-mail-badge__seal, .la-mail-badge.la-on .la-mail-badge__seal { animation: la-mail-badge-stamp 1s both; }
@keyframes la-mail-badge-flap {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  66%, 100% { opacity: 1; transform: none; }
}
@keyframes la-mail-badge-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 52% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  60.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-badge-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; }
}
@keyframes la-mail-badge-jolt {
  0%, 65% { transform: none; animation-timing-function: ease-out; }
  69% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  85%, 100% { transform: none; }
}
@keyframes la-mail-badge-stamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  26%, 52% { transform: translate(-6px, -2.5px) rotate(-20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67% { transform: translateY(1px); animation-timing-function: ease-out; }
  86%, 100% { transform: none; }
}
@keyframes la-mail-badge-gold {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-badge .la-mail-badge__envelope, .la-mail-badge .la-mail-badge__flap, .la-mail-badge .la-mail-badge__fx-raised, .la-mail-badge .la-mail-badge__fx-mouth, .la-mail-badge .la-mail-badge__seal, .la-mail-badge .la-mail-badge__fx-gold { animation: none !important; } }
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
          <rect className="la-mail-badge__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-badge__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 7.7V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.25" />
        </g>
        <path className="la-mail-badge__flap" d="M12 12.996a1.94 1.94 0 0 1-1.03-.296L2 7" />
        <path className="la-mail-badge__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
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
