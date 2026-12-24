import type { SVGProps } from 'react'

export interface GlobeXPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This page cannot be reached: the X lifts off, slams back down, and the knock wipes the grid off the globe and
// leaves it with a sad face, which looks up at the X, blinks, and gives up.
const css = `
.la-globe-x-playful .la-globe-x-playful__x { transform-box: view-box; transform-origin: 18.5px 5.5px; }
.la-globe-x-playful .la-globe-x-playful__fx-sad { opacity: 0; }
.la-globe-x-playful .la-globe-x-playful__fx-sad-eyes { transform-box: view-box; transform-origin: 11px 11.6px; }
.la-globe-x-playful:hover .la-globe-x-playful__x, .la-globe-x-playful.la-on .la-globe-x-playful__x { animation: la-globe-x-playful-slam 1.4s both; }
.la-globe-x-playful:hover .la-globe-x-playful__world, .la-globe-x-playful.la-on .la-globe-x-playful__world { animation: la-globe-x-playful-knock 1.4s both; }
.la-globe-x-playful:hover .la-globe-x-playful__art, .la-globe-x-playful.la-on .la-globe-x-playful__art { animation: la-globe-x-playful-art-hide 1.4s both; }
.la-globe-x-playful:hover .la-globe-x-playful__fx-sad, .la-globe-x-playful.la-on .la-globe-x-playful__fx-sad { animation: la-globe-x-playful-sad-show 1.4s both; }
.la-globe-x-playful:hover .la-globe-x-playful__fx-sad-eyes, .la-globe-x-playful.la-on .la-globe-x-playful__fx-sad-eyes { animation: la-globe-x-playful-look 1.4s both; }
.la-globe-x-playful:hover .la-globe-x-playful__fx-sad-mouth, .la-globe-x-playful.la-on .la-globe-x-playful__fx-sad-mouth { animation: la-globe-x-playful-sob 1.4s both; }
@keyframes la-globe-x-playful-slam {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.71% { transform: translate(0.6px, -0.6px) rotate(20deg); animation-timing-function: linear; }
  14.29% { transform: translate(0.6px, -0.6px) rotate(20deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20.71%, 100% { transform: none; }
}
@keyframes la-globe-x-playful-knock {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20.36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.57% { transform: translate(-0.9px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.14%, 100% { transform: none; }
}
@keyframes la-globe-x-playful-art-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.71% { opacity: 0; animation-timing-function: steps(1, end); }
  84% { opacity: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  97%, 100% { opacity: 1; }
}
@keyframes la-globe-x-playful-sad-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20.71% { opacity: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  92%, 100% { opacity: 0; }
}
@keyframes la-globe-x-playful-look {
  0% { transform: none; animation-timing-function: linear; }
  30% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.14% { transform: translate(1.4px, -1.2px); animation-timing-function: linear; }
  56.43% { transform: translate(1.4px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.57% { transform: translate(0px, 0.4px); animation-timing-function: steps(1, end); }
  68.57% { transform: translateY(.6px) scaleY(.15); animation-timing-function: steps(1, end); }
  74.29% { transform: translate(0px, 0.4px); animation-timing-function: steps(1, end); }
  87.14%, 100% { transform: translate(0px, 0.4px); }
}
@keyframes la-globe-x-playful-sob {
  0% { transform: none; animation-timing-function: linear; }
  30% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.14% { transform: translate(0.5px, -0.5px); animation-timing-function: linear; }
  56.43% { transform: translate(0.5px, -0.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.57%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-x-playful .la-globe-x-playful__x, .la-globe-x-playful .la-globe-x-playful__world, .la-globe-x-playful .la-globe-x-playful__art, .la-globe-x-playful .la-globe-x-playful__fx-sad, .la-globe-x-playful .la-globe-x-playful__fx-sad-eyes, .la-globe-x-playful .la-globe-x-playful__fx-sad-mouth { animation: none !important; } }
`

export function GlobeXPlayfulIcon({ size = 24, animate, className, ...props }: GlobeXPlayfulIconProps) {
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
      className={`la-globe-x-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-globe-x-playful__world">
        <g className="la-globe-x-playful__art">
          <path d="M2 12h20A10 10 0 1 1 12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 4-10" />
        </g>
        <g className="la-globe-x-playful__fx-sad">
          <path className="la-globe-x-playful__fx-sad-rim" d="M12 2a10 10 0 1 0 10 10" />
          <path className="la-globe-x-playful__fx-sad-eyes" strokeWidth={2.6} d="M7.8 11.2v.7M14.2 11.2v.7" />
          <path className="la-globe-x-playful__fx-sad-mouth" d="M7.6 17.4c1.5-2.3 5.3-2.3 6.8 0" />
        </g>
      </g>
      <g className="la-globe-x-playful__x">
        <path d="m16 3 5 5" />
        <path d="m21 3-5 5" />
      </g>
    </svg>
  )
}

export default GlobeXPlayfulIcon
