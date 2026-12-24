import type { SVGProps } from 'react'

export interface ShapesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Building with blocks: the triangle hops across onto the square and is its roof, a door opens in the front, and the circle rises into
// the sky behind the house as the sun and starts to shine. Then everything is put back.
const css = `
.la-shapes .la-shapes__fx-roof, .la-shapes .la-shapes__fx-disc, .la-shapes .la-shapes__fx-door { opacity: 0; }
.la-shapes .la-shapes__roof { transform-box: view-box; transform-origin: 12px 7px; }
.la-shapes .la-shapes__disc { transform-box: view-box; transform-origin: 17.5px 17.5px; }
.la-shapes .la-shapes__fx-rays { opacity: 0; transform-box: view-box; transform-origin: 17px 7px; }
.la-shapes .la-shapes__fx-door { transform-box: view-box; transform-origin: 6.5px 21px; }
.la-shapes:hover .la-shapes__roof, .la-shapes.la-on .la-shapes__roof { animation: la-shapes-roof 1.3s both; }
.la-shapes:hover .la-shapes__fx-roof, .la-shapes.la-on .la-shapes__fx-roof { animation: la-shapes-tiles 1.3s steps(1, end) both; }
.la-shapes:hover .la-shapes__fx-door, .la-shapes.la-on .la-shapes__fx-door { animation: la-shapes-door 1.3s both; }
.la-shapes:hover .la-shapes__disc, .la-shapes.la-on .la-shapes__disc { animation: la-shapes-rise 1.3s both; }
.la-shapes:hover .la-shapes__fx-disc, .la-shapes.la-on .la-shapes__fx-disc { animation: la-shapes-sun 1.3s steps(1, end) both; }
.la-shapes:hover .la-shapes__fx-rays, .la-shapes.la-on .la-shapes__fx-rays { animation: la-shapes-rays 1.3s both; }
@keyframes la-shapes-roof {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  6.92% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.38% { transform: translate(-2.4px, -.7px) rotate(-6deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  26.92%, 76.15% { transform: translate(-5.35px, 4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.85% { transform: translate(-3px, -.7px) rotate(-5deg); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  94.62%, 100% { transform: none; }
}
@keyframes la-shapes-tiles {
  0% { opacity: 0; }
  26.92% { opacity: 1; }
  76.15%, 100% { opacity: 0; }
}
@keyframes la-shapes-door {
  0% { opacity: 0; transform: scaleY(.2); animation-timing-function: steps(1, end); }
  30.77% { opacity: 1; transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.46%, 66.15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.31% { opacity: 1; transform: scaleY(.2); animation-timing-function: steps(1, end); }
  72.38%, 100% { opacity: 0; transform: scaleY(.2); }
}
@keyframes la-shapes-rise {
  0%, 23.08% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  46.15%, 65.38% { transform: translate(-.5px, -10.5px) scale(.8); stroke-width: 2.5; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  83.85% { transform: none; stroke-width: 2; }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-shapes-sun {
  0% { opacity: 0; }
  33.08% { opacity: 1; }
  73.85%, 100% { opacity: 0; }
}
@keyframes la-shapes-rays {
  0% { opacity: 0; transform: scale(.7); animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.77% { opacity: 1; transform: none; animation-timing-function: linear; }
  64.62% { opacity: 1; transform: rotate(30deg); animation-timing-function: steps(1, end); }
  64.69%, 100% { opacity: 0; transform: rotate(30deg); }
}
@media (prefers-reduced-motion: reduce) { .la-shapes .la-shapes__roof, .la-shapes .la-shapes__fx-roof, .la-shapes .la-shapes__fx-door, .la-shapes .la-shapes__disc, .la-shapes .la-shapes__fx-disc, .la-shapes .la-shapes__fx-rays { animation: none !important; } }
`

export function ShapesIcon({ size = 24, animate, className, ...props }: ShapesIconProps) {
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
      className={`la-shapes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shapes__roof">
        <path d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
        <path className="la-shapes__fx-roof" fill="currentColor" d="M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" />
      </g>
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path className="la-shapes__fx-door" fill="currentColor" stroke="none" d="M5.2 21v-3.4a1.3 1.3 0 0 1 2.6 0V21z" />
      <g className="la-shapes__disc">
        <circle cx="17.5" cy="17.5" r="3.5" />
        <circle className="la-shapes__fx-disc" cx="17.5" cy="17.5" r="3.5" fill="currentColor" />
      </g>
      <path className="la-shapes__fx-rays" strokeWidth={1.7} d="M22.3 7L23.2 7M20.75 10.75L21.38 11.38M17 12.3L17 13.2M13.25 10.75L12.62 11.38M11.7 7L10.8 7M13.25 3.25L12.62 2.62M17 1.7L17 0.8M20.75 3.25L21.38 2.62" />
    </svg>
  )
}

export default ShapesIcon
