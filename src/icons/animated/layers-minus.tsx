import { type SVGProps, useId } from 'react'

export interface LayersMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Two layers less: ink is poured over the stack until all three sheets are solid black, then the minus jabs at it
// and the bottom sheet is gone, jabs again and the middle one is gone too, and one sheet is left; after a beat
// they drop back out and the ink drains away.
const css = `
.la-layers-minus .la-layers-minus__fx-sheet { opacity: 0; }
.la-layers-minus:hover .la-layers-minus__ink, .la-layers-minus.la-on .la-layers-minus__ink { animation: la-layers-minus-ink 1.3s both; }
.la-layers-minus:hover .la-layers-minus__fx-sheet, .la-layers-minus.la-on .la-layers-minus__fx-sheet { animation: la-layers-minus-show-sheet 1.3s both; }
.la-layers-minus:hover .la-layers-minus__two, .la-layers-minus.la-on .la-layers-minus__two { animation: la-layers-minus-two 1.3s both; }
.la-layers-minus:hover .la-layers-minus__three, .la-layers-minus.la-on .la-layers-minus__three { animation: la-layers-minus-three 1.3s both; }
.la-layers-minus:hover .la-layers-minus__sym, .la-layers-minus.la-on .la-layers-minus__sym { animation: la-layers-minus-sym 1.3s both; }
.la-layers-minus:hover .la-layers-minus__move-three, .la-layers-minus.la-on .la-layers-minus__move-three { animation: la-layers-minus-move-three 1.3s both; }
.la-layers-minus:hover .la-layers-minus__move-two, .la-layers-minus.la-on .la-layers-minus__move-two { animation: la-layers-minus-move-two 1.3s both; }
@keyframes la-layers-minus-ink {
  0% { transform: translateY(-23px); animation-timing-function: linear; }
  1.538% { transform: translateY(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; animation-timing-function: linear; }
  73.846% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.846% { transform: translateY(23px); animation-timing-function: steps(1, end); }
  96.923%, 100% { transform: none; }
}
@keyframes la-layers-minus-show-sheet {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.538% { opacity: 1; animation-timing-function: steps(1, end); }
  93.846%, 100% { opacity: 0; }
}
@keyframes la-layers-minus-two {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.385% { opacity: 0; animation-timing-function: steps(1, end); }
  82.308%, 100% { opacity: 1; }
}
@keyframes la-layers-minus-three {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17.692% { opacity: 0; animation-timing-function: steps(1, end); }
  86.923%, 100% { opacity: 1; }
}
@keyframes la-layers-minus-sym {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.615% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.462% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.846% { transform: translateX(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.462%, 100% { transform: none; }
}
@keyframes la-layers-minus-move-three {
  0% { transform: none; animation-timing-function: linear; }
  28.462% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.385% { transform: translateY(-5px); animation-timing-function: linear; }
  42.308% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.231% { transform: translateY(-10px); animation-timing-function: linear; }
  59.231% { transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.077%, 100% { transform: none; }
}
@keyframes la-layers-minus-move-two {
  0% { transform: none; animation-timing-function: linear; }
  42.308% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.231% { transform: translateY(-5px); animation-timing-function: linear; }
  59.231% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69.231%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-minus .la-layers-minus__ink, .la-layers-minus .la-layers-minus__fx-sheet, .la-layers-minus .la-layers-minus__two, .la-layers-minus .la-layers-minus__three, .la-layers-minus .la-layers-minus__sym, .la-layers-minus .la-layers-minus__move-three, .la-layers-minus .la-layers-minus__move-two { animation: none !important; } }
`

export function LayersMinusIcon({ size = 24, animate, className, ...props }: LayersMinusIconProps) {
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
      className={`la-layers-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-layers-minus-poured-${uid}`}>
          <path className="la-layers-minus__ink" d="M0 .5h24v23H0z" />
        </clipPath>
        <mask id={`la-layers-minus-under-one-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path fill="#000" stroke="#000" strokeWidth="4.8" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
        </mask>
        <mask id={`la-layers-minus-under-two-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-layers-minus__move-two">
            <path fill="#000" stroke="#000" strokeWidth="4.8" d="M12.83 7.18a2 2 0 0 0-1.66 0L2.6 11.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          </g>
        </mask>
        <mask id={`la-layers-minus-beside-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-layers-minus__sym">
            <path stroke="#000" strokeWidth="5.2" d="M16 17h6" />
          </g>
        </mask>
      </defs>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l8.58-3.9a1 1 0 0 0 0-1.832z" />
      <g className="la-layers-minus__two">
        <path d="M2.003 11.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18" />
        <path d="M22.018 12.004a1 1 0 0 1-.598.916l-.177.08" />
      </g>
      <path className="la-layers-minus__three" d="M2.003 16.995a1 1 0 0 0 .597.915l8.58 3.91a2 2 0 0 0 .83.18 2 2 0 0 0 .83-.18l2.11-.96" />
      <path className="la-layers-minus__sym" d="M16 17h6" />
      <g mask={`url(#la-layers-minus-beside-${uid})`}>
        <g clipPath={`url(#la-layers-minus-poured-${uid})`}>
          <path className="la-layers-minus__fx-sheet" fill="currentColor" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
          <g mask={`url(#la-layers-minus-under-one-${uid})`}>
            <g className="la-layers-minus__move-two">
              <path className="la-layers-minus__fx-sheet" fill="currentColor" d="M12.83 7.18a2 2 0 0 0-1.66 0L2.6 11.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
            </g>
            <g mask={`url(#la-layers-minus-under-two-${uid})`}>
              <g className="la-layers-minus__move-three">
                <path className="la-layers-minus__fx-sheet" fill="currentColor" d="M12.83 12.18a2 2 0 0 0-1.66 0L2.6 16.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LayersMinusIcon
