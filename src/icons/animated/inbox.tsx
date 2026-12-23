import { useId, type SVGProps } from 'react'

export interface InboxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// You've got mail: one letter drops into the tray, then another, the third one sticks out of the slot, the fourth lands on top and
// rams it in, and the tray is full to bursting; then it is emptied.
const css = `
.la-inbox { overflow: visible; }
.la-inbox .la-inbox__fx-letter-a, .la-inbox .la-inbox__fx-letter-b, .la-inbox .la-inbox__fx-gap-a, .la-inbox .la-inbox__fx-gap-b, .la-inbox .la-inbox__fx-full { opacity: 0; }
.la-inbox:hover .la-inbox__fx-letter-a, .la-inbox.la-on .la-inbox__fx-letter-a { animation: la-inbox-fx-letter-a 1.4s both; }
.la-inbox:hover .la-inbox__fx-letter-b, .la-inbox.la-on .la-inbox__fx-letter-b { animation: la-inbox-fx-letter-b 1.4s both; }
.la-inbox:hover .la-inbox__fx-gap-a, .la-inbox.la-on .la-inbox__fx-gap-a { animation: la-inbox-fx-letter-a 1.4s both; }
.la-inbox:hover .la-inbox__fx-gap-b, .la-inbox.la-on .la-inbox__fx-gap-b { animation: la-inbox-fx-letter-b 1.4s both; }
.la-inbox:hover .la-inbox__tray, .la-inbox.la-on .la-inbox__tray { animation: la-inbox-tray 1.4s both; }
.la-inbox:hover .la-inbox__fx-full, .la-inbox.la-on .la-inbox__fx-full { animation: la-inbox-fx-full 1.4s both; }
.la-inbox:hover .la-inbox__level, .la-inbox.la-on .la-inbox__level { animation: la-inbox-level 1.4s both; }
@keyframes la-inbox-fx-letter-a {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  1.43% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.29% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  27.14% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.14% { opacity: 1; transform: translateY(-1.5px); animation-timing-function: linear; }
  52.86% { opacity: 1; transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.86% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  58.21% { opacity: 0; transform: translateY(13px); }
  100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-inbox-fx-letter-b {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  13.57% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.43% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  26.79% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  44.29% { opacity: 1; transform: translateY(-18px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.86% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: translateY(13px); animation-timing-function: steps(1, end); }
  60.36% { opacity: 0; transform: translateY(13px); }
  100% { opacity: 0; transform: translateY(13px); }
}
@keyframes la-inbox-tray {
  0% { transform: none; animation-timing-function: linear; }
  12.14% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.57% { transform: none; animation-timing-function: linear; }
  24.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.71% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.57% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.71% { transform: none; animation-timing-function: linear; }
  55% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.29% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.14% { transform: none; }
  100% { transform: none; }
}
@keyframes la-inbox-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58.57% { opacity: 1; animation-timing-function: steps(1, end); }
  93.57% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-inbox-level {
  0% { transform: none; animation-timing-function: linear; }
  77.86% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92.86% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-inbox .la-inbox__fx-letter-a, .la-inbox .la-inbox__fx-letter-b, .la-inbox .la-inbox__fx-gap-a, .la-inbox .la-inbox__fx-gap-b, .la-inbox .la-inbox__tray, .la-inbox .la-inbox__fx-full, .la-inbox .la-inbox__level { animation: none !important; } }
`

export function InboxIcon({ size = 24, animate, className, ...props }: InboxIconProps) {
  const uid = `la-inbox-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-inbox${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-slot`}><path d="M-6-30h36v40.2H14.9l-2 3h-1.8l-2-3H-6z" /></clipPath>
        <clipPath id={`${uid}-load`}><rect className="la-inbox__level" x="0" y="11" width="24" height="10" /></clipPath>
        <mask id={`${uid}-flap`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.5} d="m7.5 5.2 4.5 3.4 4.5-3.4" />
        </mask>
        <mask id={`${uid}-behind`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <g clipPath={`url(#${uid}-slot)`} fill="#000" stroke="#000" strokeWidth={2.4}>
            <path className="la-inbox__fx-gap-a" d="M8.6 4h6.8a1.3 1.3 0 0 1 1.3 1.3v4.9a1.3 1.3 0 0 1-1.3 1.3H8.6a1.3 1.3 0 0 1-1.3-1.3V5.3A1.3 1.3 0 0 1 8.6 4z" />
            <path className="la-inbox__fx-gap-b" d="M8.6 4h6.8a1.3 1.3 0 0 1 1.3 1.3v4.9a1.3 1.3 0 0 1-1.3 1.3H8.6a1.3 1.3 0 0 1-1.3-1.3V5.3A1.3 1.3 0 0 1 8.6 4z" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${uid}-slot)`} fill="currentColor" stroke="none">
        <g className="la-inbox__fx-letter-a"><path className="la-inbox__fx-letter-a-paper" mask={`url(#${uid}-flap)`} d="M8.6 4h6.8a1.3 1.3 0 0 1 1.3 1.3v4.9a1.3 1.3 0 0 1-1.3 1.3H8.6a1.3 1.3 0 0 1-1.3-1.3V5.3A1.3 1.3 0 0 1 8.6 4z" /></g>
        <g className="la-inbox__fx-letter-b"><path className="la-inbox__fx-letter-b-paper" mask={`url(#${uid}-flap)`} d="M8.6 4h6.8a1.3 1.3 0 0 1 1.3 1.3v4.9a1.3 1.3 0 0 1-1.3 1.3H8.6a1.3 1.3 0 0 1-1.3-1.3V5.3A1.3 1.3 0 0 1 8.6 4z" /></g>
      </g>
      <g className="la-inbox__tray">
        <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
        <g mask={`url(#${uid}-behind)`}>
          <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />
        </g>
        <g clipPath={`url(#${uid}-load)`}>
          <path className="la-inbox__fx-full" fill="currentColor" stroke="none" d="M2 12h6l2 3h4l2-3h6v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default InboxIcon
