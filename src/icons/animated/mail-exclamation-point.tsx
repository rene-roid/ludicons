import { type SVGProps, useId } from 'react'

export interface MailExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// URGENT: the flap flies open and a huge exclamation mark jumps out of the envelope and shouts three times, while
// the little one in the corner stamps on its dot with every shout; then the flap is slapped shut on it.
const css = `
.la-mail-exclamation-point .la-mail-exclamation-point__fx-lower { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-exclamation-point .la-mail-exclamation-point__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-exclamation-point .la-mail-exclamation-point__pump { transform-box: view-box; transform-origin: 12px 11px; }
.la-mail-exclamation-point .la-mail-exclamation-point__fx-mouth, .la-mail-exclamation-point .la-mail-exclamation-point__fx-shout, .la-mail-exclamation-point .la-mail-exclamation-point__fx-crown, .la-mail-exclamation-point .la-mail-exclamation-point__fx-lower, .la-mail-exclamation-point .la-mail-exclamation-point__fx-raised { opacity: 0; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__envelope, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__envelope { animation: la-mail-exclamation-point-envelope 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-lower, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-lower { animation: la-mail-exclamation-point-show-lower 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-raised, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-raised { animation: la-mail-exclamation-point-show-raised 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-mouth, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-mouth { animation: la-mail-exclamation-point-show-mouth 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__rise, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__rise { animation: la-mail-exclamation-point-rise 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__pump, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__pump { animation: la-mail-exclamation-point-pump 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-shout, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-shout { animation: la-mail-exclamation-point-show-shout 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__fx-crown, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__fx-crown { animation: la-mail-exclamation-point-show-crown 1.2s both; }
.la-mail-exclamation-point:hover .la-mail-exclamation-point__stem, .la-mail-exclamation-point.la-on .la-mail-exclamation-point__stem { animation: la-mail-exclamation-point-stem 1.2s both; }
@keyframes la-mail-exclamation-point-envelope {
  0% { transform: none; animation-timing-function: linear; }
  74.167% { transform: none; animation-timing-function: ease-out; }
  77.5% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  90.833%, 100% { transform: none; }
}
@keyframes la-mail-exclamation-point-show-lower {
  0% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.333% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  11.667% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  70.833% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  74.167% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-exclamation-point-show-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  11.667% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  20.833% { opacity: 1; transform: scaleY(.95); animation-timing-function: linear; }
  63.333% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  70.75% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  70.833%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-exclamation-point-show-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.667% { opacity: 1; animation-timing-function: steps(1, end); }
  70.833%, 100% { opacity: 0; }
}
@keyframes la-mail-exclamation-point-rise {
  0% { transform: translateY(14px); animation-timing-function: linear; }
  15% { transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.167% { transform: none; animation-timing-function: linear; }
  60.833% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: translateY(14px); animation-timing-function: steps(1, end); }
  73.333%, 100% { transform: none; }
}
@keyframes la-mail-exclamation-point-pump {
  0% { transform: none; animation-timing-function: linear; }
  30% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.167% { transform: scale(1.15); animation-timing-function: ease-in-out; }
  40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.167% { transform: scale(1.15); animation-timing-function: ease-in-out; }
  50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.167% { transform: scale(1.15); animation-timing-function: ease-in-out; }
  61.667%, 100% { transform: none; }
}
@keyframes la-mail-exclamation-point-show-shout {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  15% { opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; }
}
@keyframes la-mail-exclamation-point-show-crown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.833% { opacity: 1; animation-timing-function: steps(1, end); }
  64.167%, 100% { opacity: 0; }
}
@keyframes la-mail-exclamation-point-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.333% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.333% { transform: none; animation-timing-function: ease-in-out; }
  39.167% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.333% { transform: none; animation-timing-function: ease-in-out; }
  49.167% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53.333%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-exclamation-point .la-mail-exclamation-point__envelope, .la-mail-exclamation-point .la-mail-exclamation-point__fx-lower, .la-mail-exclamation-point .la-mail-exclamation-point__fx-raised, .la-mail-exclamation-point .la-mail-exclamation-point__fx-mouth, .la-mail-exclamation-point .la-mail-exclamation-point__rise, .la-mail-exclamation-point .la-mail-exclamation-point__pump, .la-mail-exclamation-point .la-mail-exclamation-point__fx-shout, .la-mail-exclamation-point .la-mail-exclamation-point__fx-crown, .la-mail-exclamation-point .la-mail-exclamation-point__stem { animation: none !important; } }
`

export function MailExclamationPointIcon({ size = 24, animate, className, ...props }: MailExclamationPointIconProps) {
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
      className={`la-mail-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mail-exclamation-point-mouth-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-exclamation-point__fx-mouth" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-exclamation-point-pocket-${uid}`}>
          <path d="M0 0h24v5.5l-1 1-9.4 6a3 3 0 0 1-3.2 0L1 6.5l-1-1z" />
        </clipPath>
        <mask id={`la-mail-exclamation-point-halo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-exclamation-point__rise">
            <g className="la-mail-exclamation-point__pump">
              <path className="la-mail-exclamation-point__fx-shout" stroke="#000" strokeWidth="6.4" d="M12 3v7" />
            </g>
          </g>
          <path className="la-mail-exclamation-point__fx-crown" fill="#000" stroke="none" d="M9 0h6v4H9z" />
        </mask>
      </defs>
      <g className="la-mail-exclamation-point__envelope">
        <g mask={`url(#la-mail-exclamation-point-mouth-${uid})`}>
          <path d="M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" />
        </g>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-exclamation-point__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <g mask={`url(#la-mail-exclamation-point-halo-${uid})`}>
          <path className="la-mail-exclamation-point__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
        <g clipPath={`url(#la-mail-exclamation-point-pocket-${uid})`}>
          <g className="la-mail-exclamation-point__rise">
            <g className="la-mail-exclamation-point__pump">
              <path className="la-mail-exclamation-point__fx-shout" strokeWidth="3.2" d="M12 3.2v2.4" />
              <path className="la-mail-exclamation-point__fx-shout" strokeWidth="3.4" d="M12 9.9v.01" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-mail-exclamation-point__stem" d="M20 14v4" />
      <path d="M20 22v.01" />
    </svg>
  )
}

export default MailExclamationPointIcon
