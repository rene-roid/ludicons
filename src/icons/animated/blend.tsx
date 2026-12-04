import type { SVGProps } from 'react'

export interface BlendIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blended: the two circles lean apart, then are pushed together along the diagonal until they merge into one circle at
// the centre, which bulges with the hit and holds a beat; then they spring apart, stretched along the diagonal, shoot past
// their places and settle with a damped wobble.
const css = `
.la-blend__a, .la-blend__b { transform-box: fill-box; transform-origin: center; }
.la-blend:hover .la-blend__a, .la-blend.la-on .la-blend__a { animation: la-blend-a 1.1s both; }
.la-blend:hover .la-blend__b, .la-blend.la-on .la-blend__b { animation: la-blend-b 1.1s both; }
@keyframes la-blend-a {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: translate(.6px, -.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%  { transform: translate(-3px, 3px); animation-timing-function: ease-out; }
  36%  { transform: translate(-3px, 3px) scale(1.09); animation-timing-function: ease-in-out; }
  44%  { transform: translate(-3px, 3px) scale(.97); animation-timing-function: ease-in-out; }
  50%  { transform: translate(-3px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%  { transform: translate(-.4px, .4px) rotate(-45deg) scale(1.09, .93) rotate(45deg); animation-timing-function: ease-out; }
  66%  { transform: translate(.8px, -.8px); animation-timing-function: ease-in-out; }
  76%  { transform: translate(-.45px, .45px); animation-timing-function: ease-in-out; }
  86%  { transform: translate(.15px, -.15px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-blend-b {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: translate(-.6px, .6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30%  { transform: translate(3px, -3px); animation-timing-function: ease-out; }
  36%  { transform: translate(3px, -3px) scale(1.09); animation-timing-function: ease-in-out; }
  44%  { transform: translate(3px, -3px) scale(.97); animation-timing-function: ease-in-out; }
  50%  { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%  { transform: translate(.4px, -.4px) rotate(-45deg) scale(1.09, .93) rotate(45deg); animation-timing-function: ease-out; }
  66%  { transform: translate(-.8px, .8px); animation-timing-function: ease-in-out; }
  76%  { transform: translate(.45px, -.45px); animation-timing-function: ease-in-out; }
  86%  { transform: translate(-.15px, .15px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-blend .la-blend__a, .la-blend .la-blend__b { animation: none !important; } }
`

export function BlendIcon({ size = 24, animate, className, ...props }: BlendIconProps) {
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
      className={`la-blend${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-blend__a" cx="15" cy="9" r="7" />
      <circle className="la-blend__b" cx="9" cy="15" r="7" />
    </svg>
  )
}

export default BlendIcon
