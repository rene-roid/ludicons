import { type SVGProps, useId } from 'react'

export interface MailCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unread, then read: the envelope comes in as solid black new mail, its flap swings open and the ink runs out of
// it as it is read, the tick is flicked, and the flap is slapped shut.
const css = `
.la-mail-check .la-mail-check__fx-lower { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-check .la-mail-check__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-check .la-mail-check__fx-mouth, .la-mail-check .la-mail-check__fx-lower, .la-mail-check .la-mail-check__fx-raised, .la-mail-check .la-mail-check__fx-ink { opacity: 0; }
.la-mail-check:hover .la-mail-check__envelope, .la-mail-check.la-on .la-mail-check__envelope { animation: la-mail-check-envelope 1.2s both; }
.la-mail-check:hover .la-mail-check__fx-lower, .la-mail-check.la-on .la-mail-check__fx-lower { animation: la-mail-check-show-lower 1.2s both; }
.la-mail-check:hover .la-mail-check__fx-raised, .la-mail-check.la-on .la-mail-check__fx-raised { animation: la-mail-check-show-raised 1.2s both; }
.la-mail-check:hover .la-mail-check__fx-mouth, .la-mail-check.la-on .la-mail-check__fx-mouth { animation: la-mail-check-show-mouth 1.2s both; }
.la-mail-check:hover .la-mail-check__level, .la-mail-check.la-on .la-mail-check__level { animation: la-mail-check-level 1.2s both; }
.la-mail-check:hover .la-mail-check__fx-ink, .la-mail-check.la-on .la-mail-check__fx-ink { animation: la-mail-check-show-ink 1.2s both; }
.la-mail-check:hover .la-mail-check__fold, .la-mail-check.la-on .la-mail-check__fold { animation: la-mail-check-fold 1.2s both; }
.la-mail-check:hover .la-mail-check__tick, .la-mail-check.la-on .la-mail-check__tick { animation: la-mail-check-tick 1.2s both; }
@keyframes la-mail-check-envelope {
  0% { transform: none; animation-timing-function: linear; }
  74.167% { transform: none; animation-timing-function: ease-out; }
  77.5% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  90.833%, 100% { transform: none; }
}
@keyframes la-mail-check-show-lower {
  0% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  35.833% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  70.833% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  74.167% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-check-show-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  35.833% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  45% { opacity: 1; transform: scaleY(.95); animation-timing-function: linear; }
  63.333% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  70.75% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  70.833%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-check-show-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.833% { opacity: 1; animation-timing-function: steps(1, end); }
  70.833%, 100% { opacity: 0; }
}
@keyframes la-mail-check-level {
  0% { transform: translateY(-17px); animation-timing-function: linear; }
  2.5% { transform: translateY(-17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.333% { transform: none; animation-timing-function: linear; }
  26.667% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  41.667% { transform: translateY(18px); animation-timing-function: steps(1, end); }
  45%, 100% { transform: none; }
}
@keyframes la-mail-check-show-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.5% { opacity: 1; animation-timing-function: steps(1, end); }
  41.667%, 100% { opacity: 0; }
}
@keyframes la-mail-check-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.333% { opacity: 0; animation-timing-function: steps(1, end); }
  30.833%, 100% { opacity: 1; }
}
@keyframes la-mail-check-tick {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  46.667% { stroke-dasharray: .6 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.333%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-check .la-mail-check__envelope, .la-mail-check .la-mail-check__fx-lower, .la-mail-check .la-mail-check__fx-raised, .la-mail-check .la-mail-check__fx-mouth, .la-mail-check .la-mail-check__level, .la-mail-check .la-mail-check__fx-ink, .la-mail-check .la-mail-check__fold, .la-mail-check .la-mail-check__tick { animation: none !important; } }
`

export function MailCheckIcon({ size = 24, animate, className, ...props }: MailCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
        <mask id={`la-mail-check-mouth-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-check__fx-mouth" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-check-level-${uid}`}>
          <path className="la-mail-check__level" d="M0 3h24v18H0z" />
        </clipPath>
        <mask id={`la-mail-check-crease-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth="1.9" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          <path stroke="#000" strokeWidth="5.4" d="m16 19 2 2 4-4" />
          <path className="la-mail-check__fx-mouth" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
      </defs>
      <g className="la-mail-check__envelope">
        <g mask={`url(#la-mail-check-mouth-${uid})`}>
          <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" />
        </g>
        <path className="la-mail-check__fold" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-check__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-check__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        <g mask={`url(#la-mail-check-crease-${uid})`}>
          <g clipPath={`url(#la-mail-check-level-${uid})`}>
            <path className="la-mail-check__fx-ink" fill="currentColor" d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2z" />
          </g>
        </g>
      </g>
      <path className="la-mail-check__tick" pathLength={1} d="m16 19 2 2 4-4" />
    </svg>
  )
}

export default MailCheckIcon
