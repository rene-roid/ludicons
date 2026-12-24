import { useId, type SVGProps } from 'react'

export interface CrownPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Long live the king: the crown rises and turns to gold, a king with a fine moustache pops up under it, it settles
// on his head and he blinks regally; then he is gone and it is just a crown again.
const css = `
.la-crown-playful .la-crown-playful__fx-gold, .la-crown-playful .la-crown-playful__fx-king { opacity: 0; }
.la-crown-playful .la-crown-playful__crown, .la-crown-playful .la-crown-playful__gild, .la-crown-playful .la-crown-playful__band, .la-crown-playful .la-crown-playful__shade { transform-box: view-box; transform-origin: 0 0; }
.la-crown-playful .la-crown-playful__fx-king { transform-box: view-box; transform-origin: 12px 10px; }
.la-crown-playful .la-crown-playful__fx-king-eye { transform-box: fill-box; transform-origin: center; }
.la-crown-playful:hover .la-crown-playful__crown, .la-crown-playful.la-on .la-crown-playful__crown { animation: la-crown-playful-crown 1.15s both; }
.la-crown-playful:hover .la-crown-playful__gild, .la-crown-playful.la-on .la-crown-playful__gild { animation: la-crown-playful-gild 1.15s both; }
.la-crown-playful:hover .la-crown-playful__fx-gold, .la-crown-playful.la-on .la-crown-playful__fx-gold { animation: la-crown-playful-fx-gold 1.15s both; }
.la-crown-playful:hover .la-crown-playful__shade, .la-crown-playful.la-on .la-crown-playful__shade { animation: la-crown-playful-shade 1.15s both; }
.la-crown-playful:hover .la-crown-playful__band, .la-crown-playful.la-on .la-crown-playful__band { animation: la-crown-playful-band 1.15s both; }
.la-crown-playful:hover .la-crown-playful__fx-king, .la-crown-playful.la-on .la-crown-playful__fx-king { animation: la-crown-playful-fx-king 1.15s both; }
.la-crown-playful:hover .la-crown-playful__fx-king-eye, .la-crown-playful.la-on .la-crown-playful__fx-king-eye { animation: la-crown-playful-fx-king-eye 1.15s both; }
@keyframes la-crown-playful-crown {
  0% { transform: translate(0, 0) scale(1); stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(5.28px, -.2px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  26.96% { transform: translate(5.28px, -.2px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.04% { transform: translate(5.28px, .5px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  74.78% { transform: translate(5.28px, .5px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78% { transform: translate(0, 0) scale(1); stroke-width: 2; }
  100% { transform: translate(0, 0) scale(1); stroke-width: 2; }
}
@keyframes la-crown-playful-gild {
  0% { transform: translate(0, 0) scale(1); stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(5.28px, -.2px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  26.96% { transform: translate(5.28px, -.2px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.04% { transform: translate(5.28px, .5px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  74.78% { transform: translate(5.28px, .5px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78% { transform: translate(0, 0) scale(1); stroke-width: 2; }
  100% { transform: translate(0, 0) scale(1); stroke-width: 2; }
}
@keyframes la-crown-playful-fx-gold {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.43% { opacity: 1; animation-timing-function: steps(1, end); }
  78.0% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  94%, 100% { opacity: 0; }
}
@keyframes la-crown-playful-shade {
  0% { transform: translate(0, 0) scale(1); stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(5.28px, -.2px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  26.96% { transform: translate(5.28px, -.2px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.04% { transform: translate(5.28px, .5px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  74.78% { transform: translate(5.28px, .5px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78% { transform: translate(0, 0) scale(1); stroke-width: 2; }
  100% { transform: translate(0, 0) scale(1); stroke-width: 2; }
}
@keyframes la-crown-playful-band {
  0% { transform: translate(0, 0) scale(1); stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: translate(5.28px, -2.5px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  26.96% { transform: translate(5.28px, -2.5px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.04% { transform: translate(5.28px, -1.8px) scale(.56); stroke-width: 3.6; animation-timing-function: linear; }
  74.78% { transform: translate(5.28px, -1.8px) scale(.56); stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78% { transform: translate(0, 0) scale(1); stroke-width: 2; }
  100% { transform: translate(0, 0) scale(1); stroke-width: 2; }
}
@keyframes la-crown-playful-fx-king {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  14.78% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.09% { opacity: 1; transform: none; animation-timing-function: linear; }
  32.17% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.52% { opacity: 1; transform: translateY(.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.96% { opacity: 1; transform: none; animation-timing-function: linear; }
  73.91% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.48% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  83.57% { opacity: 0; transform: scale(.3); }
  100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-crown-playful-fx-king-eye {
  0% { transform: none; animation-timing-function: linear; }
  50.43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.91% { transform: scaleY(.2); animation-timing-function: linear; }
  57.39% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.74% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-crown-playful .la-crown-playful__crown, .la-crown-playful .la-crown-playful__gild, .la-crown-playful .la-crown-playful__fx-gold, .la-crown-playful .la-crown-playful__shade, .la-crown-playful .la-crown-playful__band, .la-crown-playful .la-crown-playful__fx-king, .la-crown-playful .la-crown-playful__fx-king-eye { animation: none !important; } }
`

export function CrownPlayfulIcon({ size = 24, animate, className, ...props }: CrownPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-crown-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-crown-playful-worn-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <g className="la-crown-playful__shade"><path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" fill="#000" stroke="#000" strokeWidth={7} /></g>
        </mask>
      </defs>
      <g mask={`url(#la-crown-playful-worn-${uid})`}>
        <g className="la-crown-playful__fx-king">
          <circle className="la-crown-playful__fx-king-face" cx="12" cy="15.6" r="6.3" />
          <path className="la-crown-playful__fx-king-eye" d="M9.4 14.4v.4M14.6 14.4v.4" />
          <path className="la-crown-playful__fx-king-moustache" fill="currentColor" stroke="none" d="M12 17.1c-1-1.1-3.6-.8-4.5 1.3 1.6 1 3.5.8 4.5-.3 1 1.1 2.9 1.3 4.5.3-.9-2.1-3.5-2.4-4.5-1.3z" />
        </g>
      </g>
      <g className="la-crown-playful__gild"><path className="la-crown-playful__fx-gold" fill="currentColor" d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" /></g>
      <path className="la-crown-playful__crown" d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
      <path className="la-crown-playful__band" d="M5 21h14" />
    </svg>
  )
}

export default CrownPlayfulIcon
