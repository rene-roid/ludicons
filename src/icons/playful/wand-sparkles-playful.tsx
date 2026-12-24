import { type SVGProps, useId } from 'react'

export interface WandSparklesPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The flower trick: the wand draws its sparkles in one after another, and a big flower springs open on the end of it; it is
// held up for all to see, then bursts, and its petals fly off as the sparkles.
const css = `
.la-wand-sparkles-playful .la-wand-sparkles-playful__s1 { transform-box: view-box; transform-origin: 5px 8px; }
.la-wand-sparkles-playful .la-wand-sparkles-playful__s2 { transform-box: view-box; transform-origin: 19px 16px; }
.la-wand-sparkles-playful .la-wand-sparkles-playful__s3 { transform-box: view-box; transform-origin: 10px 3px; }
.la-wand-sparkles-playful .la-wand-sparkles-playful__room { transform: scale(0); transform-box: view-box; transform-origin: 17.8px 6.2px; }
.la-wand-sparkles-playful .la-wand-sparkles-playful__fx-petal { opacity: 0; }
.la-wand-sparkles-playful .la-wand-sparkles-playful__fx-flower { opacity: 0; transform-box: view-box; transform-origin: 17.8px 6.2px; }
.la-wand-sparkles-playful:hover .la-wand-sparkles-playful__s1, .la-wand-sparkles-playful.la-on .la-wand-sparkles-playful__s1 { animation: la-wand-sparkles-playful-s1 1.2s both; }
.la-wand-sparkles-playful:hover .la-wand-sparkles-playful__s2, .la-wand-sparkles-playful.la-on .la-wand-sparkles-playful__s2 { animation: la-wand-sparkles-playful-s2 1.2s both; }
.la-wand-sparkles-playful:hover .la-wand-sparkles-playful__s3, .la-wand-sparkles-playful.la-on .la-wand-sparkles-playful__s3 { animation: la-wand-sparkles-playful-s3 1.2s both; }
.la-wand-sparkles-playful:hover .la-wand-sparkles-playful__room, .la-wand-sparkles-playful.la-on .la-wand-sparkles-playful__room { animation: la-wand-sparkles-playful-room 1.2s both; }
.la-wand-sparkles-playful:hover .la-wand-sparkles-playful__fx-petal, .la-wand-sparkles-playful.la-on .la-wand-sparkles-playful__fx-petal { animation: la-wand-sparkles-playful-petal 1.2s both; }
.la-wand-sparkles-playful:hover .la-wand-sparkles-playful__fx-flower, .la-wand-sparkles-playful.la-on .la-wand-sparkles-playful__fx-flower { animation: la-wand-sparkles-playful-flower 1.2s both; }
@keyframes la-wand-sparkles-playful-s1 {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  17.5% { opacity: 1; transform: translate(10.5px, -1.48px) scale(.5); animation-timing-function: steps(1, end); }
  17.7% { opacity: 0; transform: translate(10.5px, -1.48px) scale(.5); animation-timing-function: steps(1, end); }
  70.8% { opacity: 1; transform: translate(7.68px, -1.08px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-wand-sparkles-playful-s2 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  25% { opacity: 1; transform: translate(-0.98px, -8.04px) scale(.5); animation-timing-function: steps(1, end); }
  25.2% { opacity: 0; transform: translate(-0.98px, -8.04px) scale(.5); animation-timing-function: steps(1, end); }
  72.5% { opacity: 1; transform: translate(-0.72px, -5.88px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91.7% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-wand-sparkles-playful-s3 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  32.5% { opacity: 1; transform: translate(6.4px, 2.62px) scale(.5); animation-timing-function: steps(1, end); }
  32.7% { opacity: 0; transform: translate(6.4px, 2.62px) scale(.5); animation-timing-function: steps(1, end); }
  74.2% { opacity: 1; transform: translate(4.68px, 1.92px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  93.3% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-wand-sparkles-playful-room {
  0% { transform: scale(0); }
  31.7% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { transform: none; animation-timing-function: steps(1, end); }
  67.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.8% { transform: scale(0); }
  100% { transform: scale(0); }
}
@keyframes la-wand-sparkles-playful-petal {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.7% { opacity: 1; animation-timing-function: steps(1, end); }
  71% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-wand-sparkles-playful-flower {
  0% { opacity: 0; transform: scale(.1) rotate(-90deg); animation-timing-function: steps(1, end); }
  31.7% { opacity: 1; transform: scale(.1) rotate(-90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  64.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.8% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  71% { opacity: 0; transform: scale(.2); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-wand-sparkles-playful .la-wand-sparkles-playful__s1, .la-wand-sparkles-playful .la-wand-sparkles-playful__s2, .la-wand-sparkles-playful .la-wand-sparkles-playful__s3, .la-wand-sparkles-playful .la-wand-sparkles-playful__room, .la-wand-sparkles-playful .la-wand-sparkles-playful__fx-petal, .la-wand-sparkles-playful .la-wand-sparkles-playful__fx-flower { animation: none !important; } }
`

export function WandSparklesPlayfulIcon({ size = 24, animate, className, ...props }: WandSparklesPlayfulIconProps) {
  const id = `la-wand-sparkles-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wand-sparkles-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <circle className="la-wand-sparkles-playful__room" cx="17.8" cy="6.2" r="6.7" fill="#000" />
        </mask>
        <mask id={`${id}-eye`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" stroke="none">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="17.8" cy="6.2" r="1.75" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#${id}-cut)`}>
        <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
        <path d="m14 7 3 3" />
      </g>
      <g className="la-wand-sparkles-playful__s1">
        <path d="M5 6v4" />
        <path d="M7 8H3" />
      </g>
      <g className="la-wand-sparkles-playful__s2">
        <path d="M19 14v4" />
        <path d="M21 16h-4" />
      </g>
      <g className="la-wand-sparkles-playful__s3">
        <path d="M10 2v2" />
        <path d="M11 3H9" />
      </g>
      <g className="la-wand-sparkles-playful__fx-flower" fill="currentColor" stroke="none">
        <g mask={`url(#${id}-eye)`}>
          <circle className="la-wand-sparkles-playful__fx-petal" cx="17.8" cy="3" r="2.25" />
          <circle className="la-wand-sparkles-playful__fx-petal" cx="20.84" cy="5.21" r="2.25" />
          <circle className="la-wand-sparkles-playful__fx-petal" cx="19.68" cy="8.79" r="2.25" />
          <circle className="la-wand-sparkles-playful__fx-petal" cx="15.92" cy="8.79" r="2.25" />
          <circle className="la-wand-sparkles-playful__fx-petal" cx="14.76" cy="5.21" r="2.25" />
        </g>
      </g>
    </svg>
  )
}

export default WandSparklesPlayfulIcon
