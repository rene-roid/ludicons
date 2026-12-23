import type { SVGProps } from 'react'

export interface EarbudsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pair dances to the music: both stems kick over to one side on the beat, then swing across to the other side
// together, and hang straight again.
const css = `
.la-earbuds .la-earbuds__left { transform-box: view-box; transform-origin: 7px 7px; }
.la-earbuds .la-earbuds__right { transform-box: view-box; transform-origin: 17px 7px; }
.la-earbuds:hover .la-earbuds__left, .la-earbuds.la-on .la-earbuds__left { animation: la-earbuds-kick 1.1s both; }
.la-earbuds:hover .la-earbuds__right, .la-earbuds.la-on .la-earbuds__right { animation: la-earbuds-kick 1.1s both; }
@keyframes la-earbuds-kick {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  20%, 28% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50%, 58% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-earbuds .la-earbuds__left, .la-earbuds .la-earbuds__right { animation: none !important; } }
`

export function EarbudsIcon({ size = 24, animate, className, ...props }: EarbudsIconProps) {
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
      className={`la-earbuds${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-earbuds__right" d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" />
      <path className="la-earbuds__left" d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" />
    </svg>
  )
}

export default EarbudsIcon
