import { type SVGProps, useId } from 'react'

export interface LayersPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two layers more: ink is poured over the stack until all three sheets are solid black and they slip together into
// a single one; then the plus is pressed and a second sheet drops out from under it, pressed again and there is a
// third; then the ink drains away.
const css = `
.la-layers-plus .la-layers-plus__sym { transform-box: view-box; transform-origin: 19px 17px; }
.la-layers-plus .la-layers-plus__fx-sheet { opacity: 0; }
.la-layers-plus:hover .la-layers-plus__ink, .la-layers-plus.la-on .la-layers-plus__ink { animation: la-layers-plus-ink 1.3s both; }
.la-layers-plus:hover .la-layers-plus__fx-sheet, .la-layers-plus.la-on .la-layers-plus__fx-sheet { animation: la-layers-plus-show-sheet 1.3s both; }
.la-layers-plus:hover .la-layers-plus__two, .la-layers-plus.la-on .la-layers-plus__two { animation: la-layers-plus-two 1.3s both; }
.la-layers-plus:hover .la-layers-plus__three, .la-layers-plus.la-on .la-layers-plus__three { animation: la-layers-plus-three 1.3s both; }
.la-layers-plus:hover .la-layers-plus__sym, .la-layers-plus.la-on .la-layers-plus__sym { animation: la-layers-plus-sym 1.3s both; }
.la-layers-plus:hover .la-layers-plus__move-three, .la-layers-plus.la-on .la-layers-plus__move-three { animation: la-layers-plus-move-three 1.3s both; }
.la-layers-plus:hover .la-layers-plus__move-two, .la-layers-plus.la-on .la-layers-plus__move-two { animation: la-layers-plus-move-two 1.3s both; }
@keyframes la-layers-plus-ink {
  0% { transform: translateY(-23px); animation-timing-function: linear; }
  1.538% { transform: translateY(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; animation-timing-function: linear; }
  72.308% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.308% { transform: translateY(23px); animation-timing-function: steps(1, end); }
  95.385%, 100% { transform: none; }
}
@keyframes la-layers-plus-show-sheet {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.538% { opacity: 1; animation-timing-function: steps(1, end); }
  92.308%, 100% { opacity: 0; }
}
@keyframes la-layers-plus-two {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.385% { opacity: 0; animation-timing-function: steps(1, end); }
  80.769%, 100% { opacity: 1; }
}
@keyframes la-layers-plus-three {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.692% { opacity: 0; animation-timing-function: steps(1, end); }
  85.385%, 100% { opacity: 1; }
}
@keyframes la-layers-plus-sym {
  0% { transform: none; animation-timing-function: linear; }
  26.154% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.846% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.231% { transform: scale(.66); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.231% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.615% { transform: scale(.66); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.154%, 100% { transform: none; }
}
@keyframes la-layers-plus-move-three {
  0% { transform: none; animation-timing-function: linear; }
  19.231% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: translateY(-10px); animation-timing-function: linear; }
  38.462% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.923% { transform: translateY(-5px); animation-timing-function: linear; }
  53.846% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.846%, 100% { transform: none; }
}
@keyframes la-layers-plus-move-two {
  0% { transform: none; animation-timing-function: linear; }
  19.231% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: translateY(-5px); animation-timing-function: linear; }
  38.462% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.462%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-plus .la-layers-plus__ink, .la-layers-plus .la-layers-plus__fx-sheet, .la-layers-plus .la-layers-plus__two, .la-layers-plus .la-layers-plus__three, .la-layers-plus .la-layers-plus__sym, .la-layers-plus .la-layers-plus__move-three, .la-layers-plus .la-layers-plus__move-two { animation: none !important; } }
`

export function LayersPlusIcon({ size = 24, animate, className, ...props }: LayersPlusIconProps) {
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
      className={`la-layers-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-layers-plus-poured-${uid}`}>
          <path className="la-layers-plus__ink" d="M0 .5h24v23H0z" />
        </clipPath>
        <mask id={`la-layers-plus-under-one-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="#000" strokeWidth="4.8" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
        </mask>
        <mask id={`la-layers-plus-under-two-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-layers-plus__move-two">
            <path fill="#000" stroke="#000" strokeWidth="4.8" d="M12.83 7.18a2 2 0 0 0-1.66 0L2.6 11.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </mask>
        <mask id={`la-layers-plus-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-layers-plus__sym">
            <path stroke="#000" strokeWidth="5.2" d="M16 17h6M19 14v6" />
          </g>
        </mask>
      </defs>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.831z" />
      <path className="la-layers-plus__two" d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 .825.178" />
      <path className="la-layers-plus__three" d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l2.116-.962" />
      <g className="la-layers-plus__sym">
        <path d="M16 17h6" />
        <path d="M19 14v6" />
      </g>
      <g mask={`url(#la-layers-plus-beside-${uid})`}>
        <g clipPath={`url(#la-layers-plus-poured-${uid})`}>
          <path className="la-layers-plus__fx-sheet" fill="currentColor" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          <g mask={`url(#la-layers-plus-under-one-${uid})`}>
            <g className="la-layers-plus__move-two">
              <path className="la-layers-plus__fx-sheet" fill="currentColor" d="M12.83 7.18a2 2 0 0 0-1.66 0L2.6 11.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
            </g>
            <g mask={`url(#la-layers-plus-under-two-${uid})`}>
              <g className="la-layers-plus__move-three">
                <path className="la-layers-plus__fx-sheet" fill="currentColor" d="M12.83 12.18a2 2 0 0 0-1.66 0L2.6 16.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LayersPlusIcon
