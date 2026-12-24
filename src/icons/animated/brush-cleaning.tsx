import type { SVGProps } from 'react'

export interface BrushCleaningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scrubbing: the brush is pressed down onto the floor and scrubbed hard back and forth, its planted bristles
// bending under it, and it works up a lather: soap bubbles swell up on both sides, float and pop one after another.
const css = `
.la-brush-cleaning .la-brush-cleaning__fx-foam-a, .la-brush-cleaning .la-brush-cleaning__fx-foam-b, .la-brush-cleaning .la-brush-cleaning__fx-foam-c, .la-brush-cleaning .la-brush-cleaning__fx-burst-a, .la-brush-cleaning .la-brush-cleaning__fx-burst-b, .la-brush-cleaning .la-brush-cleaning__fx-burst-c { opacity: 0; }
.la-brush-cleaning .la-brush-cleaning__bristles { transform-box: view-box; transform-origin: 12px 22px; }
.la-brush-cleaning .la-brush-cleaning__fx-foam-a { transform-box: fill-box; transform-origin: center; }
.la-brush-cleaning .la-brush-cleaning__fx-foam-b { transform-box: fill-box; transform-origin: center; }
.la-brush-cleaning .la-brush-cleaning__fx-foam-c { transform-box: fill-box; transform-origin: center; }
.la-brush-cleaning:hover .la-brush-cleaning__body, .la-brush-cleaning.la-on .la-brush-cleaning__body { animation: la-brush-cleaning-body 1.2s both; }
.la-brush-cleaning:hover .la-brush-cleaning__bristles, .la-brush-cleaning.la-on .la-brush-cleaning__bristles { animation: la-brush-cleaning-bristles 1.2s both; }
.la-brush-cleaning:hover .la-brush-cleaning__fx-foam-a, .la-brush-cleaning.la-on .la-brush-cleaning__fx-foam-a { animation: la-brush-cleaning-foam-a 1.2s both; }
.la-brush-cleaning:hover .la-brush-cleaning__fx-foam-b, .la-brush-cleaning.la-on .la-brush-cleaning__fx-foam-b { animation: la-brush-cleaning-foam-b 1.2s both; }
.la-brush-cleaning:hover .la-brush-cleaning__fx-foam-c, .la-brush-cleaning.la-on .la-brush-cleaning__fx-foam-c { animation: la-brush-cleaning-foam-c 1.2s both; }
.la-brush-cleaning:hover .la-brush-cleaning__fx-burst-a, .la-brush-cleaning.la-on .la-brush-cleaning__fx-burst-a { animation: la-brush-cleaning-burst-a 1.2s both; }
.la-brush-cleaning:hover .la-brush-cleaning__fx-burst-b, .la-brush-cleaning.la-on .la-brush-cleaning__fx-burst-b { animation: la-brush-cleaning-burst-b 1.2s both; }
.la-brush-cleaning:hover .la-brush-cleaning__fx-burst-c, .la-brush-cleaning.la-on .la-brush-cleaning__fx-burst-c { animation: la-brush-cleaning-burst-c 1.2s both; }
@keyframes la-brush-cleaning-body {
  0% { transform: translate(0, 0); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  11% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  21.08% { transform: translate(2px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  33% { transform: translate(-2px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  44.92% { transform: translate(2px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  56.83% { transform: translate(-2px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  66.92% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  82.5%, 100% { transform: translate(0, 0); }
}
@keyframes la-brush-cleaning-bristles {
  0% { transform: skewX(0deg) scaleY(1); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  11% { transform: skewX(0.0deg) scaleY(.85); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  21.08% { transform: skewX(-16.1deg) scaleY(.85); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  33% { transform: skewX(16.1deg) scaleY(.85); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  44.92% { transform: skewX(-16.1deg) scaleY(.85); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  56.83% { transform: skewX(16.1deg) scaleY(.85); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  66.92% { transform: skewX(0.0deg) scaleY(.85); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  82.5%, 100% { transform: skewX(0deg) scaleY(1); }
}
@keyframes la-brush-cleaning-foam-a {
  0% { opacity: 0; transform: translateY(6px) scale(.3); animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: translateY(6px) scale(.3); animation-timing-function: ease-out; }
  46.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  46.75%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brush-cleaning-foam-b {
  0% { opacity: 0; transform: translateY(6px) scale(.3); animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: translateY(6px) scale(.3); animation-timing-function: ease-out; }
  63.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  63.42%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brush-cleaning-foam-c {
  0% { opacity: 0; transform: translateY(6px) scale(.3); animation-timing-function: steps(1, end); }
  54.17% { opacity: 1; transform: translateY(6px) scale(.3); animation-timing-function: ease-out; }
  80% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: none; }
}
@keyframes la-brush-cleaning-burst-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.67% { opacity: 1; animation-timing-function: steps(1, end); }
  54.17%, 100% { opacity: 0; }
}
@keyframes la-brush-cleaning-burst-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  63.33% { opacity: 1; animation-timing-function: steps(1, end); }
  70.83%, 100% { opacity: 0; }
}
@keyframes la-brush-cleaning-burst-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; animation-timing-function: steps(1, end); }
  87.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-brush-cleaning .la-brush-cleaning__body, .la-brush-cleaning .la-brush-cleaning__bristles, .la-brush-cleaning .la-brush-cleaning__fx-foam-a, .la-brush-cleaning .la-brush-cleaning__fx-foam-b, .la-brush-cleaning .la-brush-cleaning__fx-foam-c, .la-brush-cleaning .la-brush-cleaning__fx-burst-a, .la-brush-cleaning .la-brush-cleaning__fx-burst-b, .la-brush-cleaning .la-brush-cleaning__fx-burst-c { animation: none !important; } }
`

export function BrushCleaningIcon({ size = 24, animate, className, ...props }: BrushCleaningIconProps) {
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
      className={`la-brush-cleaning${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-brush-cleaning__bristles">
        <path d="m16 22-1-4" />
        <path d="M19 14H5l-1.973 6.767A1 1 0 0 0 4 22h16a1 1 0 0 0 .973-1.233z" />
        <path d="m8 22 1-4" />
      </g>
      <path className="la-brush-cleaning__body" d="M19 14a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1" />
      <g strokeWidth="1.7">
        <circle className="la-brush-cleaning__fx-foam-a" cx="3.7" cy="5.5" r="2.3" />
        <circle className="la-brush-cleaning__fx-foam-b" cx="20" cy="4" r="2.7" />
        <circle className="la-brush-cleaning__fx-foam-c" cx="4" cy="4" r="2.6" />
        <path className="la-brush-cleaning__fx-burst-a" d="M3.7 3.7V2.5M3.7 7.3v1.2M1.9 5.5H1M5.5 5.5h1" />
        <path className="la-brush-cleaning__fx-burst-b" d="M20 2.2V1M20 5.8V7M18.2 4H17M21.8 4H23" />
        <path className="la-brush-cleaning__fx-burst-c" d="M4 2.2V1M4 5.8V7M2.2 4H1M5.8 4H7" />
      </g>
    </svg>
  )
}

export default BrushCleaningIcon
