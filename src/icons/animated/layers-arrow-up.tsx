import { type SVGProps, useId } from 'react'

export interface LayersArrowUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brought up the stack: the arrow is drawn back down and the bottom layer is picked, solid black; then the arrow
// shoots up and takes it along, from the bottom of the pile right to the top, white on the layer it carries, and the
// layer is gone over the top.
const css = `
.la-layers-arrow-up .la-layers-arrow-up__fx-pick { opacity: 0; transform: translate(0px, 13px); }
.la-layers-arrow-up .la-layers-arrow-up__fx-layer { opacity: 0; }
.la-layers-arrow-up:hover .la-layers-arrow-up__arrow, .la-layers-arrow-up.la-on .la-layers-arrow-up__arrow { animation: la-layers-arrow-up-arrow 1.2s both; }
.la-layers-arrow-up:hover .la-layers-arrow-up__fx-pick, .la-layers-arrow-up.la-on .la-layers-arrow-up__fx-pick { animation: la-layers-arrow-up-pick 1.2s both; }
.la-layers-arrow-up:hover .la-layers-arrow-up__fall, .la-layers-arrow-up.la-on .la-layers-arrow-up__fall { animation: la-layers-arrow-up-fall 1.2s both; }
.la-layers-arrow-up:hover .la-layers-arrow-up__fx-layer, .la-layers-arrow-up.la-on .la-layers-arrow-up__fx-layer { animation: la-layers-arrow-up-layer-show 1.2s both; }
@keyframes la-layers-arrow-up-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: translate(0px, 3.9px); animation-timing-function: linear; }
  27.5% { transform: translate(0px, 3.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translate(0px, 1.6px); animation-timing-function: linear; }
  75% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-layers-arrow-up-pick {
  0% { opacity: 1; transform: translate(0px, 13px); animation-timing-function: linear; }
  9.17% { opacity: 1; transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.17% { opacity: 1; transform: none; animation-timing-function: linear; }
  61.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: translate(0px, -13px); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 1; transform: translate(0px, 13px); }
}
@keyframes la-layers-arrow-up-fall {
  0% { transform: none; animation-timing-function: linear; }
  27.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translate(0px, -9.8px); animation-timing-function: linear; }
  80.08% { transform: translate(0px, -9.8px); animation-timing-function: steps(1, end); }
  80.17%, 100% { transform: none; }
}
@keyframes la-layers-arrow-up-layer-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  99.17%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-arrow-up .la-layers-arrow-up__arrow, .la-layers-arrow-up .la-layers-arrow-up__fx-pick, .la-layers-arrow-up .la-layers-arrow-up__fall, .la-layers-arrow-up .la-layers-arrow-up__fx-layer { animation: none !important; } }
`

export function LayersArrowUpIcon({ size = 24, animate, className, ...props }: LayersArrowUpIconProps) {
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
      className={`la-layers-arrow-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-layers-arrow-up-window-${uid}`}>
          <path className="la-layers-arrow-up__fx-pick" d="M0 10.2h24v13.6H0z" />
        </clipPath>
        <mask id={`la-layers-arrow-up-behind-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-layers-arrow-up__fall">
            <g clipPath={`url(#la-layers-arrow-up-window-${uid})`}>
              <path fill="#000" stroke="#000" strokeWidth={4.6} d="M12.83 12.18a2 2 0 0 0-1.66 0L2.6 16.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
            </g>
          </g>
        </mask>
        <mask id={`la-layers-arrow-up-over-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-layers-arrow-up__fall">
            <g clipPath={`url(#la-layers-arrow-up-window-${uid})`}>
              <path fill="#000" stroke="#000" d="M12.83 12.18a2 2 0 0 0-1.66 0L2.6 16.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
            </g>
          </g>
        </mask>
        <mask id={`la-layers-arrow-up-cut-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000">
            <g className="la-layers-arrow-up__arrow">
              <path d="M12 12V2" />
              <path d="m9 5 3-3 3 3" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-layers-arrow-up-behind-${uid})`}>
        <path d="M2 17.002a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92" />
        <path d="M7.674 8.774 2.58 11.09a1 1 0 0 0 0 1.822l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 .59-.92 1 1 0 0 0-.59-.922l-5.078-2.308" />
      </g>
      <g mask={`url(#la-layers-arrow-up-over-${uid})`}>
        <g className="la-layers-arrow-up__arrow">
          <path d="M12 12V2" />
          <path d="m9 5 3-3 3 3" />
        </g>
      </g>
      <g mask={`url(#la-layers-arrow-up-cut-${uid})`}>
        <g className="la-layers-arrow-up__fall">
          <g clipPath={`url(#la-layers-arrow-up-window-${uid})`}>
            <path className="la-layers-arrow-up__fx-layer" fill="currentColor" stroke="currentColor" d="M12.83 12.18a2 2 0 0 0-1.66 0L2.6 16.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LayersArrowUpIcon
