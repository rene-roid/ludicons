import { type SVGProps, useId } from 'react'

export interface HeartPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More love, please: the plus is a pump. It backs off and is pushed into the heart twice, and each push sends the
// love up inside it, first to the half, then to the brim; full to the top the heart beats, lub-dub, and lets it out
// again.
const css = `
.la-heart-plus .la-heart-plus__fx-love { transform: translate(0px, 21px); opacity: 0; }
.la-heart-plus .la-heart-plus__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-plus:hover .la-heart-plus__plus, .la-heart-plus.la-on .la-heart-plus__plus { animation: la-heart-plus-pump 1.2s both; }
.la-heart-plus:hover .la-heart-plus__fx-love, .la-heart-plus.la-on .la-heart-plus__fx-love { animation: la-heart-plus-love 1.2s both; }
.la-heart-plus:hover .la-heart-plus__heart, .la-heart-plus.la-on .la-heart-plus__heart { animation: la-heart-plus-beat 1.2s both; }
@keyframes la-heart-plus-pump {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.67% { transform: translate(-2px, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.5% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33% { transform: translate(-2px, -1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67%, 100% { transform: none; }
}
@keyframes la-heart-plus-love {
  0% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: linear; }
  10% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21.67% { transform: translate(6px, 10.5px); opacity: 1; animation-timing-function: linear; }
  26.67% { transform: translate(6px, 10.5px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { transform: translate(0px, 0px); opacity: 1; animation-timing-function: linear; }
  71.67% { transform: translate(0px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: translate(6px, 21px); opacity: 1; }
}
@keyframes la-heart-plus-beat {
  0% { transform: none; animation-timing-function: linear; }
  10.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: scale(0.93); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { transform: none; animation-timing-function: linear; }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { transform: scale(0.93); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.83% { transform: scale(0.88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.33% { transform: scale(1.07); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { transform: scale(0.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { transform: scale(1.07); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-plus .la-heart-plus__plus, .la-heart-plus .la-heart-plus__fx-love, .la-heart-plus .la-heart-plus__heart { animation: none !important; } }
`

export function HeartPlusIcon({ size = 24, animate, className, ...props }: HeartPlusIconProps) {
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
      className={`la-heart-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-plus-inside-${uid}`}>
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </clipPath>
        <mask id={`la-heart-plus-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={5.2}>
            <g className="la-heart-plus__plus">
              <path d="M15 15h6" />
              <path d="M18 12v6" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-heart-plus-clear-${uid})`}>
        <g className="la-heart-plus__heart">
          <g clipPath={`url(#la-heart-plus-inside-${uid})`}>
            <path className="la-heart-plus__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
          </g>
        </g>
      </g>
      <g className="la-heart-plus__heart">
        <path d="m14.479 19.374-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49" />
      </g>
      <g className="la-heart-plus__plus">
        <path d="M15 15h6" />
        <path d="M18 12v6" />
      </g>
    </svg>
  )
}

export default HeartPlusIcon
