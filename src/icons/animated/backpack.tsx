import { useId, type SVGProps } from 'react'

export interface BackpackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Packed: the pack fills up solid from the bottom to the top, the slider of its zip runs across in white and closes it,
// and it empties again.
const css = `
.la-backpack .la-backpack__fx-load, .la-backpack .la-backpack__fx-zip, .la-backpack .la-backpack__fx-slider { opacity: 0; }
.la-backpack .la-backpack__fx-slider { transform-box: fill-box; transform-origin: center; }
.la-backpack:hover .la-backpack__fx-load, .la-backpack.la-on .la-backpack__fx-load { animation: la-backpack-load 1.15s both; }
.la-backpack:hover .la-backpack__fx-zip, .la-backpack.la-on .la-backpack__fx-zip { animation: la-backpack-zip 1.15s both; }
.la-backpack:hover .la-backpack__fx-slider, .la-backpack.la-on .la-backpack__fx-slider { animation: la-backpack-slider 1.15s both; }
@keyframes la-backpack-load {
  0% { opacity: 1; transform: translateY(17px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  34%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translateY(17px); }
}
@keyframes la-backpack-zip {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  35% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  55%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-backpack-slider {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  55% { opacity: 1; transform: translateX(8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63% { opacity: 1; transform: translateX(8px) scale(0); animation-timing-function: steps(1, end); }
  63.1%, 100% { opacity: 0; transform: translateX(8px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-backpack .la-backpack__fx-load, .la-backpack .la-backpack__fx-zip, .la-backpack .la-backpack__fx-slider { animation: none !important; } }
`

export function BackpackIcon({ size = 24, animate, className, ...props }: BackpackIconProps) {
  const id = `la-backpack-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-backpack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-pack`}>
          <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`${id}-full`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-backpack__fx-zip" pathLength={1} d="M8 10h8" />
            <circle className="la-backpack__fx-slider" cx="8" cy="10" r="2.1" fill="#000" stroke="none" />
            <path d="M8 18h8" />
            <path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-backpack__fx-load" fill="#000" stroke="none" d="M3 5.5h18v17H3z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-bare)`}>
        <path d="M8 10h8" />
        <path d="M8 18h8" />
        <path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" />
      </g>
      <g clipPath={`url(#${id}-pack)`}>
        <g mask={`url(#${id}-full)`}>
          <path className="la-backpack__fx-load" fill="currentColor" stroke="none" d="M3 5.5h18v17H3z" />
        </g>
      </g>
      <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

export default BackpackIcon
