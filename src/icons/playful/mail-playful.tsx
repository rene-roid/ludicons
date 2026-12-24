import { type SVGProps, useId } from 'react'

export interface MailPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A love letter: the flap swings open and a big solid heart rises out of the envelope, beats twice and sinks back
// in, then the flap is slapped shut on it.
const css = `
.la-mail-playful .la-mail-playful__fx-lower { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-playful .la-mail-playful__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-playful .la-mail-playful__beat { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-playful .la-mail-playful__fx-mouth, .la-mail-playful .la-mail-playful__fx-heart, .la-mail-playful .la-mail-playful__fx-crown, .la-mail-playful .la-mail-playful__fx-lower, .la-mail-playful .la-mail-playful__fx-raised { opacity: 0; }
.la-mail-playful:hover .la-mail-playful__envelope, .la-mail-playful.la-on .la-mail-playful__envelope { animation: la-mail-playful-envelope 1.2s both; }
.la-mail-playful:hover .la-mail-playful__fx-lower, .la-mail-playful.la-on .la-mail-playful__fx-lower { animation: la-mail-playful-show-lower 1.2s both; }
.la-mail-playful:hover .la-mail-playful__fx-raised, .la-mail-playful.la-on .la-mail-playful__fx-raised { animation: la-mail-playful-show-raised 1.2s both; }
.la-mail-playful:hover .la-mail-playful__fx-mouth, .la-mail-playful.la-on .la-mail-playful__fx-mouth { animation: la-mail-playful-show-mouth 1.2s both; }
.la-mail-playful:hover .la-mail-playful__rise, .la-mail-playful.la-on .la-mail-playful__rise { animation: la-mail-playful-rise 1.2s both; }
.la-mail-playful:hover .la-mail-playful__beat, .la-mail-playful.la-on .la-mail-playful__beat { animation: la-mail-playful-beat 1.2s both; }
.la-mail-playful:hover .la-mail-playful__fx-heart, .la-mail-playful.la-on .la-mail-playful__fx-heart { animation: la-mail-playful-show-heart 1.2s both; }
.la-mail-playful:hover .la-mail-playful__fx-crown, .la-mail-playful.la-on .la-mail-playful__fx-crown { animation: la-mail-playful-show-crown 1.2s both; }
@keyframes la-mail-playful-envelope {
  0% { transform: none; animation-timing-function: linear; }
  73.333% { transform: none; animation-timing-function: ease-out; }
  76.667% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-mail-playful-show-lower {
  0% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  3.333% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  11.667% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  70% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  73.333% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  74.167%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-playful-show-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  11.667% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  20.833% { opacity: 1; transform: scaleY(.95); animation-timing-function: linear; }
  62.5% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  69.917% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-playful-show-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.667% { opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; }
}
@keyframes la-mail-playful-rise {
  0% { transform: translateY(12px); animation-timing-function: linear; }
  14.167% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.667% { transform: none; animation-timing-function: linear; }
  57.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.333% { transform: translateY(12px); animation-timing-function: steps(1, end); }
  71.667%, 100% { transform: none; }
}
@keyframes la-mail-playful-beat {
  0% { transform: none; animation-timing-function: linear; }
  32.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.5% { transform: scale(1.18); animation-timing-function: ease-in-out; }
  43.333% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.333% { transform: scale(1.22); animation-timing-function: ease-in-out; }
  57.5%, 100% { transform: none; }
}
@keyframes la-mail-playful-show-heart {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.167% { opacity: 1; animation-timing-function: steps(1, end); }
  68.333%, 100% { opacity: 0; }
}
@keyframes la-mail-playful-show-crown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.167% { opacity: 1; animation-timing-function: steps(1, end); }
  60.833%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-playful .la-mail-playful__envelope, .la-mail-playful .la-mail-playful__fx-lower, .la-mail-playful .la-mail-playful__fx-raised, .la-mail-playful .la-mail-playful__fx-mouth, .la-mail-playful .la-mail-playful__rise, .la-mail-playful .la-mail-playful__beat, .la-mail-playful .la-mail-playful__fx-heart, .la-mail-playful .la-mail-playful__fx-crown { animation: none !important; } }
`

export function MailPlayfulIcon({ size = 24, animate, className, ...props }: MailPlayfulIconProps) {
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
      className={`la-mail-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mail-playful-mouth-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-playful__fx-mouth" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <clipPath id={`la-mail-playful-pocket-${uid}`}>
          <path d="M0 0h24v5.5l-1 1-9.4 6a3 3 0 0 1-3.2 0L1 6.5l-1-1z" />
        </clipPath>
        <mask id={`la-mail-playful-halo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-playful__rise">
            <g className="la-mail-playful__beat">
              <path className="la-mail-playful__fx-heart" fill="#000" stroke="#000" strokeWidth="2.6" d="M12 11.3 7.4 6.7a2.95 2.95 0 0 1 4.2-4.2l.4.4.4-.4a2.95 2.95 0 0 1 4.2 4.2z" />
            </g>
          </g>
          <path className="la-mail-playful__fx-crown" fill="#000" stroke="none" d="M9 0h6v4H9z" />
        </mask>
      </defs>
      <g className="la-mail-playful__envelope">
        <g mask={`url(#la-mail-playful-mouth-${uid})`}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </g>
        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <path className="la-mail-playful__fx-lower" d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
        <g mask={`url(#la-mail-playful-halo-${uid})`}>
          <path className="la-mail-playful__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
        <g clipPath={`url(#la-mail-playful-pocket-${uid})`}>
          <g className="la-mail-playful__rise">
            <g className="la-mail-playful__beat">
              <path className="la-mail-playful__fx-heart" fill="currentColor" stroke="none" d="M12 11.3 7.4 6.7a2.95 2.95 0 0 1 4.2-4.2l.4.4.4-.4a2.95 2.95 0 0 1 4.2 4.2z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default MailPlayfulIcon
