import { type SVGProps, useId } from 'react'

export interface LayersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filled layer by layer: ink is poured over the stack, the top sheet soaks up its fill, then the one under it, then
// the last, until all three lie there solid black with clean gaps in between; then it drains away through the bottom
// in the same order.
const css = `
.la-layers .la-layers__fx-ink { opacity: 0; transform: translate(0px, -23px); }
.la-layers .la-layers__fx-sheet { opacity: 0; }
.la-layers:hover .la-layers__fx-ink, .la-layers.la-on .la-layers__fx-ink { animation: la-layers-pour 1.25s both; }
.la-layers:hover .la-layers__one, .la-layers.la-on .la-layers__one { animation: la-layers-give-one 1.25s both; }
.la-layers:hover .la-layers__two, .la-layers.la-on .la-layers__two { animation: la-layers-give-two 1.25s both; }
.la-layers:hover .la-layers__three, .la-layers.la-on .la-layers__three { animation: la-layers-give-three 1.25s both; }
.la-layers:hover .la-layers__fx-sheet, .la-layers.la-on .la-layers__fx-sheet { animation: la-layers-sheet-show 1.25s both; }
@keyframes la-layers-pour {
  0% { opacity: 1; transform: translate(0px, -23px); animation-timing-function: linear; }
  2.4% { opacity: 1; transform: translate(0px, -23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.2% { opacity: 1; transform: translate(0px, -11.6px); animation-timing-function: linear; }
  19.2% { opacity: 1; transform: translate(0px, -11.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.8% { opacity: 1; transform: translate(0px, -6px); animation-timing-function: linear; }
  32.8% { opacity: 1; transform: translate(0px, -6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.6% { opacity: 1; transform: translate(0px, 11.6px); animation-timing-function: linear; }
  76% { opacity: 1; transform: translate(0px, 11.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.2% { opacity: 1; transform: translate(0px, 17px); animation-timing-function: linear; }
  85.6% { opacity: 1; transform: translate(0px, 17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.8% { opacity: 1; transform: translate(0px, 23px); animation-timing-function: steps(1, end); }
  92.88%, 100% { opacity: 1; transform: translate(0px, -23px); }
}
@keyframes la-layers-give-one {
  0% { transform: none; animation-timing-function: linear; }
  9.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.2%, 100% { transform: none; }
}
@keyframes la-layers-give-two {
  0% { transform: none; animation-timing-function: linear; }
  23.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.8%, 100% { transform: none; }
}
@keyframes la-layers-give-three {
  0% { transform: none; animation-timing-function: linear; }
  36.8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.4% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.4%, 100% { transform: none; }
}
@keyframes la-layers-sheet-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-layers .la-layers__fx-ink, .la-layers .la-layers__one, .la-layers .la-layers__two, .la-layers .la-layers__three, .la-layers .la-layers__fx-sheet { animation: none !important; } }
`

export function LayersIcon({ size = 24, animate, className, ...props }: LayersIconProps) {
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
      className={`la-layers${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-layers-poured-${uid}`}>
          <path className="la-layers__fx-ink" d="M0 .5h24v23H0z" />
        </clipPath>
        <mask id={`la-layers-underone-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g className="la-layers__one">
            <path fill="#000" stroke="#000" strokeWidth={4.8} d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </mask>
        <mask id={`la-layers-undertwo-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g className="la-layers__two">
            <path fill="#000" stroke="#000" strokeWidth={4.8} d="M12.83 7.18a2 2 0 0 0-1.66 0L2.6 11.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </mask>
      </defs>
      <path className="la-layers__one" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
      <path className="la-layers__two" d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path className="la-layers__three" d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
      <g>
        <g clipPath={`url(#la-layers-poured-${uid})`}>
          <g className="la-layers__one">
            <path className="la-layers__fx-sheet" fill="currentColor" stroke="currentColor" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </g>
      </g>
      <g mask={`url(#la-layers-underone-${uid})`}>
        <g clipPath={`url(#la-layers-poured-${uid})`}>
          <g className="la-layers__two">
            <path className="la-layers__fx-sheet" fill="currentColor" stroke="currentColor" d="M12.83 7.18a2 2 0 0 0-1.66 0L2.6 11.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </g>
      </g>
      <g mask={`url(#la-layers-undertwo-${uid})`}>
        <g clipPath={`url(#la-layers-poured-${uid})`}>
          <g className="la-layers__three">
            <path className="la-layers__fx-sheet" fill="currentColor" stroke="currentColor" d="M12.83 12.18a2 2 0 0 0-1.66 0L2.6 16.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LayersIcon
