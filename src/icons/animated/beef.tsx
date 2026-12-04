import type { SVGProps } from 'react'

export interface BeefIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the grill: the steak is peeled up by one end and slapped down flat; it lands floppy and jiggles like raw meat,
// the bone wobbling a beat behind, while wisps of steam curl up off the hot grill beside it.
const css = `
.la-beef .la-beef__lift { transform-box: view-box; transform-origin: 20px 20px; }
.la-beef .la-beef__squash { transform-box: view-box; transform-origin: 11px 22px; }
.la-beef .la-beef__bone { transform-box: fill-box; transform-origin: center; }
.la-beef .la-beef__fx-steam-l, .la-beef .la-beef__fx-steam-r, .la-beef .la-beef__fx-steam-c { opacity: 0; }
.la-beef:hover .la-beef__lift, .la-beef.la-on .la-beef__lift { animation: la-beef-lift 1.1s both; }
.la-beef:hover .la-beef__squash, .la-beef.la-on .la-beef__squash { animation: la-beef-jiggle 1.1s both; }
.la-beef:hover .la-beef__bone, .la-beef.la-on .la-beef__bone { animation: la-beef-bone 1.1s both; }
.la-beef:hover .la-beef__fx-steam-l, .la-beef.la-on .la-beef__fx-steam-l { animation: la-beef-steam .6s .42s ease-out both; }
.la-beef:hover .la-beef__fx-steam-r, .la-beef.la-on .la-beef__fx-steam-r { animation: la-beef-steam .6s .5s ease-out both; }
.la-beef:hover .la-beef__fx-steam-c, .la-beef.la-on .la-beef__fx-steam-c { animation: la-beef-steam .55s .52s ease-out both; }
@keyframes la-beef-lift {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: rotate(11deg) scale(.94); animation-timing-function: cubic-bezier(.7, 0, 1, .5); }
  35% { transform: none; animation-timing-function: ease-out; }
  41% { transform: rotate(-1.5deg); animation-timing-function: ease-in-out; }
  48%, 100% { transform: none; }
}
@keyframes la-beef-jiggle {
  0%, 34% { transform: none; animation-timing-function: ease-out; }
  37% { transform: scale(1.08, .84); animation-timing-function: ease-in-out; }
  46% { transform: scale(.95, 1.07); animation-timing-function: ease-in-out; }
  55% { transform: scale(1.04, .95); animation-timing-function: ease-in-out; }
  64% { transform: scale(.98, 1.02); animation-timing-function: ease-in-out; }
  73%, 100% { transform: none; }
}
@keyframes la-beef-bone {
  0%, 36% { transform: none; animation-timing-function: ease-out; }
  42% { transform: translateY(.9px) scale(1.15, .8); animation-timing-function: ease-in-out; }
  51% { transform: translateY(-.7px) scale(.9, 1.1); animation-timing-function: ease-in-out; }
  60% { transform: translateY(.3px) scale(1.05, .96); animation-timing-function: ease-in-out; }
  70%, 100% { transform: none; }
}
@keyframes la-beef-steam {
  0% { opacity: 0; transform: none; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  15% { opacity: 1; }
  50% { opacity: 1; transform: translateY(-.8px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; transform: translateY(-1.8px); stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-beef .la-beef__lift, .la-beef .la-beef__squash, .la-beef .la-beef__bone, .la-beef .la-beef__fx-steam-l, .la-beef .la-beef__fx-steam-r, .la-beef .la-beef__fx-steam-c { animation: none !important; } }
`

export function BeefIcon({ size = 24, animate, className, ...props }: BeefIconProps) {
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
      className={`la-beef${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-beef__lift">
        <g className="la-beef__squash">
          <path d="M16.4 13.7A6.5 6.5 0 1 0 6.28 6.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3" />
          <path d="m18.5 6 1.754 3.5a6.48 6.48 0 0 1-1.854 8.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" />
          <circle className="la-beef__bone" cx="12.5" cy="8.5" r="2.5" />
        </g>
      </g>
      <path className="la-beef__fx-steam-l" pathLength={1} strokeWidth={1.5} d="M2.6 8.2c-.9-.9.9-1.7 0-2.6s.9-1.7 0-2.6" />
      <path className="la-beef__fx-steam-r" pathLength={1} strokeWidth={1.5} d="M21.8 7c-.9-.9.9-1.7 0-2.6s.9-1.7 0-2.6" />
      <path className="la-beef__fx-steam-c" pathLength={1} strokeWidth={1.5} d="M19.6 4.4c-.7-.7.7-1.3 0-2" />
    </svg>
  )
}

export default BeefIcon
