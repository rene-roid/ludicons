import { type SVGProps, useId } from 'react'

export interface GiftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It is alive: the present hops twice on its own, the lid flies up and a kitten pops out of the box, blinks at you,
// ducks back in, and the lid drops shut over it.
const css = `
.la-gift-playful { overflow: visible; }
.la-gift-playful .la-gift-playful__box { transform-box: view-box; transform-origin: 12px 21px; }
.la-gift-playful .la-gift-playful__lid { transform-box: view-box; transform-origin: 12px 11px; }
.la-gift-playful .la-gift-playful__fx-cat { opacity: 0; }
.la-gift-playful .la-gift-playful__fx-rim { opacity: 0; }
.la-gift-playful .la-gift-playful__fx-ribbon { opacity: 0; }
.la-gift-playful .la-gift-playful__fx-knot { opacity: 0; }
.la-gift-playful .la-gift-playful__eyes { transform-box: fill-box; transform-origin: center; }
.la-gift-playful:hover .la-gift-playful__box, .la-gift-playful.la-on .la-gift-playful__box { animation: la-gift-playful-hop 1.3s both; }
.la-gift-playful:hover .la-gift-playful__lid, .la-gift-playful.la-on .la-gift-playful__lid { animation: la-gift-playful-lid 1.3s both; }
.la-gift-playful:hover .la-gift-playful__fx-cat, .la-gift-playful.la-on .la-gift-playful__fx-cat { animation: la-gift-playful-cat 1.3s both; }
.la-gift-playful:hover .la-gift-playful__eyes, .la-gift-playful.la-on .la-gift-playful__eyes { animation: la-gift-playful-blink 1.3s both; }
.la-gift-playful:hover .la-gift-playful__fx-rim, .la-gift-playful.la-on .la-gift-playful__fx-rim { animation: la-gift-playful-open 1.3s steps(1, end) both; }
.la-gift-playful:hover .la-gift-playful__fx-ribbon, .la-gift-playful.la-on .la-gift-playful__fx-ribbon { animation: la-gift-playful-open 1.3s steps(1, end) both; }
.la-gift-playful:hover .la-gift-playful__fx-knot, .la-gift-playful.la-on .la-gift-playful__fx-knot { animation: la-gift-playful-open 1.3s steps(1, end) both; }
.la-gift-playful:hover .la-gift-playful__ribbon, .la-gift-playful.la-on .la-gift-playful__ribbon { animation: la-gift-playful-shut 1.3s steps(1, end) both; }
@keyframes la-gift-playful-hop {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  5.38% { transform: translateY(-1.8px) rotate(-3deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  10% { transform: none; animation-timing-function: linear; }
  12.31% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.69% { transform: translateY(-1.8px) rotate(3deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  22.31% { transform: none; animation-timing-function: linear; }
  86.92% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.62% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-gift-playful-lid {
  0% { transform: none; animation-timing-function: linear; }
  24.62% { transform: none; animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  39.23% { transform: translateY(-10.6px) rotate(9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.46% { transform: translateY(-9.4px) rotate(-5deg); animation-timing-function: linear; }
  73.85% { transform: translateY(-9.6px) rotate(-5deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.92% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-gift-playful-cat {
  0% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  24.69% { opacity: 1; transform: translateY(11px); animation-timing-function: linear; }
  26.54% { opacity: 1; transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.23% { opacity: 1; transform: none; animation-timing-function: linear; }
  70% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80% { opacity: 1; transform: translateY(11px); animation-timing-function: steps(1, end); }
  80.08% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(11px); }
}
@keyframes la-gift-playful-blink {
  0% { transform: none; animation-timing-function: linear; }
  49.23% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.31% { transform: scaleY(.12); animation-timing-function: linear; }
  54.62% { transform: scaleY(.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.69% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-gift-playful-open {
  0% { opacity: 0; }
  24.62% { opacity: 1; }
  86.92% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-gift-playful-shut {
  0% { opacity: 1; }
  24.62% { opacity: 0; }
  86.92% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-gift-playful .la-gift-playful__box, .la-gift-playful .la-gift-playful__lid, .la-gift-playful .la-gift-playful__fx-cat, .la-gift-playful .la-gift-playful__eyes, .la-gift-playful .la-gift-playful__fx-rim, .la-gift-playful .la-gift-playful__fx-ribbon, .la-gift-playful .la-gift-playful__fx-knot, .la-gift-playful .la-gift-playful__ribbon { animation: none !important; } }
`

export function GiftPlayfulIcon({ size = 24, animate, className, ...props }: GiftPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-gift-playful-inside-${uid}`
  const faceId = `la-gift-playful-face-${uid}`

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
      className={`la-gift-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={insideId}>
          <rect x="4" y="-6" width="16" height="17" />
        </clipPath>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="-12" y="-14" width="48" height="50">
          <rect x="-12" y="-14" width="48" height="50" fill="white" stroke="none" />
          <g className="la-gift-playful__fx-cat">
            <path className="la-gift-playful__eyes" fill="black" stroke="none" d="M8.2 7.9a1.1 1.4 0 1 0 2.2 0a1.1 1.4 0 1 0-2.2 0zM13.6 7.9a1.1 1.4 0 1 0 2.2 0a1.1 1.4 0 1 0-2.2 0z" />
          </g>
        </mask>
      </defs>
      <g className="la-gift-playful__box">
        <g clipPath={`url(#${insideId})`}>
          <g mask={`url(#${faceId})`}>
            <path className="la-gift-playful__fx-cat" fill="currentColor" strokeWidth={1} d="M6.6 1.6 9.6 3.9a8 8 0 0 1 4.8 0l3-2.3c.5 1.7.7 3.3.5 4.6a5.4 5.4 0 0 1 .3 1.8V13H5.8V8a5.4 5.4 0 0 1 .3-1.8c-.2-1.3 0-2.9.5-4.6z" />
          </g>
        </g>
        <path className="la-gift-playful__ribbon" d="M12 7v14" />
        <path className="la-gift-playful__fx-ribbon" d="M12 11v10" />
        <path className="la-gift-playful__fx-rim" d="M4 11h16" />
        <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
        <g className="la-gift-playful__lid">
          <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
          <rect x="3" y="7" width="18" height="4" rx="1" />
          <path className="la-gift-playful__fx-knot" d="M12 7v4" />
        </g>
      </g>
    </svg>
  )
}

export default GiftPlayfulIcon
