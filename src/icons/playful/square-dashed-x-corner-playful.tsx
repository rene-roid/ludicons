import { type SVGProps, useId } from 'react'

export interface SquareDashedXCornerPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Not in here: a cat comes up in the empty slot and makes itself at home, the dashes joining up round it into a real box; the X lifts
// off its corner and slams back down, the box falls apart into dashes again and the cat is gone in a flash.
// The cat and the closing outline are stand-ins; the outline is one path whose dashes grow over the gaps.
const css = `
.la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__fx-cat { opacity: 0; }
.la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__fx-wall { opacity: 0; }
.la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__x { transform-box: view-box; transform-origin: 18.5px 18.5px; }
.la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__eyes { transform-box: fill-box; transform-origin: center; }
.la-square-dashed-x-corner-playful:hover .la-square-dashed-x-corner-playful__x, .la-square-dashed-x-corner-playful.la-on .la-square-dashed-x-corner-playful__x { animation: la-square-dashed-x-corner-playful-slam 1.2s both; }
.la-square-dashed-x-corner-playful:hover .la-square-dashed-x-corner-playful__fx-cat, .la-square-dashed-x-corner-playful.la-on .la-square-dashed-x-corner-playful__fx-cat { animation: la-square-dashed-x-corner-playful-cat-show 1.2s both; }
.la-square-dashed-x-corner-playful:hover .la-square-dashed-x-corner-playful__rise, .la-square-dashed-x-corner-playful.la-on .la-square-dashed-x-corner-playful__rise { animation: la-square-dashed-x-corner-playful-rise 1.2s both; }
.la-square-dashed-x-corner-playful:hover .la-square-dashed-x-corner-playful__eyes, .la-square-dashed-x-corner-playful.la-on .la-square-dashed-x-corner-playful__eyes { animation: la-square-dashed-x-corner-playful-blink 1.2s both; }
.la-square-dashed-x-corner-playful:hover .la-square-dashed-x-corner-playful__fx-wall, .la-square-dashed-x-corner-playful.la-on .la-square-dashed-x-corner-playful__fx-wall { animation: la-square-dashed-x-corner-playful-wall-show 1.2s both, la-square-dashed-x-corner-playful-join 1.2s both; }
@keyframes la-square-dashed-x-corner-playful-slam {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58%, 62% { transform: translate(.3px, -1.8px) rotate(-35deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-corner-playful-cat-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-x-corner-playful-rise {
  0%, 3% { transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 69% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  82%, 97% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-corner-playful-blink {
  0%, 33% { transform: none; animation-timing-function: steps(1, end); }
  34% { transform: scaleY(.15); animation-timing-function: steps(1, end); }
  39%, 58% { transform: none; animation-timing-function: steps(1, end); }
  59%, 97% { transform: scaleY(1.25); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-square-dashed-x-corner-playful-wall-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; }
}
@keyframes la-square-dashed-x-corner-playful-join {
  0%, 12% { stroke-dasharray: 1 4 3.1416 4 1 4 1 4 3.1416 4 1 4 1 4 3.1416 4 1 4; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 69% { stroke-dasharray: 5 0 7.142 0 5 0 5 0 7.142 0 5 0 5 0 7.142 0 1 4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { stroke-dasharray: 1 4 3.1416 4 1 4 1 4 3.1416 4 1 4 1 4 3.1416 4 1 4; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__x, .la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__fx-cat, .la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__rise, .la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__eyes, .la-square-dashed-x-corner-playful .la-square-dashed-x-corner-playful__fx-wall { animation: none !important; } }
`

export function SquareDashedXCornerPlayfulIcon({ size = 24, animate, className, ...props }: SquareDashedXCornerPlayfulIconProps) {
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
      className={`la-square-dashed-x-corner-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-dashed-x-corner-playful-slot-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="18.5" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-square-dashed-x-corner-playful-eyes-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="40">
          <rect width="24" height="40" fill="#fff" stroke="none" />
          <path className="la-square-dashed-x-corner-playful__eyes" d="M8.2 10.2v1.1M11.8 10.2v1.1" stroke="#000" strokeWidth={1.8} />
        </mask>
      </defs>
      <path d="M14 3h1" />
      <path d="M19 3a2 2 0 0 1 2 2" />
      <path d="M21 9v1" />
      <path d="M3 14v1" />
      <path d="M3 9v1" />
      <path d="M5 21a2 2 0 0 1-2-2" />
      <path d="M5 3a2 2 0 0 0-2 2" />
      <path d="M9 21h1" />
      <path d="M9 3h1" />
      <path className="la-square-dashed-x-corner-playful__fx-wall" d="M10 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5" />
      <g mask={`url(#la-square-dashed-x-corner-playful-slot-${uid})`}>
        <g className="la-square-dashed-x-corner-playful__rise">
          <path className="la-square-dashed-x-corner-playful__fx-cat" mask={`url(#la-square-dashed-x-corner-playful-eyes-${uid})`} d="M6.2 6.6 8.6 8.2h2.8l2.4-1.6v4.9a3.8 3.8 0 0 1-1.6 3.1c.5.9.8 2.3.8 5.4H7c0-3.1.3-4.5.8-5.4a3.8 3.8 0 0 1-1.6-3.1z" fill="currentColor" strokeWidth={1} />
        </g>
      </g>
      <g className="la-square-dashed-x-corner-playful__x">
        <path d="m16 16 5 5" />
        <path d="m21 16-5 5" />
      </g>
    </svg>
  )
}

export default SquareDashedXCornerPlayfulIcon
