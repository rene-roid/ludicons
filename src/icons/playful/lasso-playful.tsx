import { type SVGProps, useId } from 'react'

export interface LassoPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Yee-haw: a bull pops up in the middle of the loop, the rope is pulled tight round its neck, its eyes go wide and it
// snorts steam out of both nostrils, then it ducks down through the rope and gets away as the loop springs open.
const css = `
.la-lasso-playful .la-lasso-playful__fx-bull, .la-lasso-playful .la-lasso-playful__fx-puff-l, .la-lasso-playful .la-lasso-playful__fx-puff-r, .la-lasso-playful .la-lasso-playful__fx-neck, .la-lasso-playful .la-lasso-playful__fx-cut { opacity: 0; }
.la-lasso-playful .la-lasso-playful__fx-bull-eyes { transform-box: view-box; transform-origin: 12px 7.4px; }
.la-lasso-playful .la-lasso-playful__fx-puff-l { transform-box: view-box; transform-origin: 9.4px 13px; }
.la-lasso-playful .la-lasso-playful__fx-puff-r { transform-box: view-box; transform-origin: 14.6px 13px; }
.la-lasso-playful .la-lasso-playful__fx-loop1, .la-lasso-playful .la-lasso-playful__fx-loop2, .la-lasso-playful .la-lasso-playful__fx-loop3, .la-lasso-playful .la-lasso-playful__fx-loop4, .la-lasso-playful .la-lasso-playful__fx-loop5, .la-lasso-playful .la-lasso-playful__fx-loop6, .la-lasso-playful .la-lasso-playful__fx-loop7 { opacity: 0; }
.la-lasso-playful:hover .la-lasso-playful__fx-bull, .la-lasso-playful.la-on .la-lasso-playful__fx-bull { animation: la-lasso-playful-bull 1.25s both; }
.la-lasso-playful:hover .la-lasso-playful__fx-bull-eyes, .la-lasso-playful.la-on .la-lasso-playful__fx-bull-eyes { animation: la-lasso-playful-eyes 1.25s both; }
.la-lasso-playful:hover .la-lasso-playful__fx-puff-l, .la-lasso-playful.la-on .la-lasso-playful__fx-puff-l { animation: la-lasso-playful-puffl 1.25s both; }
.la-lasso-playful:hover .la-lasso-playful__fx-puff-r, .la-lasso-playful.la-on .la-lasso-playful__fx-puff-r { animation: la-lasso-playful-puffr 1.25s both; }
.la-lasso-playful:hover .la-lasso-playful__fx-neck, .la-lasso-playful.la-on .la-lasso-playful__fx-neck { animation: la-lasso-playful-held 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-cut, .la-lasso-playful.la-on .la-lasso-playful__fx-cut { animation: la-lasso-playful-held 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-bull-pupils, .la-lasso-playful.la-on .la-lasso-playful__fx-bull-pupils { animation: la-lasso-playful-stare 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__rope, .la-lasso-playful.la-on .la-lasso-playful__rope { animation: la-lasso-playful-loop0 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-loop1, .la-lasso-playful.la-on .la-lasso-playful__fx-loop1 { animation: la-lasso-playful-loop1 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-loop2, .la-lasso-playful.la-on .la-lasso-playful__fx-loop2 { animation: la-lasso-playful-loop2 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-loop3, .la-lasso-playful.la-on .la-lasso-playful__fx-loop3 { animation: la-lasso-playful-loop3 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-loop4, .la-lasso-playful.la-on .la-lasso-playful__fx-loop4 { animation: la-lasso-playful-loop4 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-loop5, .la-lasso-playful.la-on .la-lasso-playful__fx-loop5 { animation: la-lasso-playful-loop5 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-loop6, .la-lasso-playful.la-on .la-lasso-playful__fx-loop6 { animation: la-lasso-playful-loop6 1.25s steps(1, end) both; }
.la-lasso-playful:hover .la-lasso-playful__fx-loop7, .la-lasso-playful.la-on .la-lasso-playful__fx-loop7 { animation: la-lasso-playful-loop7 1.25s steps(1, end) both; }
@keyframes la-lasso-playful-bull {
  0% { opacity: 0; transform: translateY(16px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translateY(16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { opacity: 1; transform: none; animation-timing-function: linear; }
  29.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { opacity: 1; transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.8% { opacity: 1; transform: translateY(17px); animation-timing-function: steps(1, end); }
  80.88% { opacity: 0; transform: translateY(17px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(16px); }
}
@keyframes la-lasso-playful-eyes {
  0% { transform: scale(1, .75); animation-timing-function: linear; }
  28.8% { transform: scale(1, .75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.2% { transform: scale(1.6); animation-timing-function: linear; }
  100% { transform: scale(1.6); }
}
@keyframes la-lasso-playful-puffl {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.2% { opacity: 1; transform: translate(-2px, .6px); animation-timing-function: linear; }
  59.2% { opacity: 1; transform: translate(-2.6px, .8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.6% { opacity: 0; transform: translate(-3.8px, 1px) scale(.7); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-lasso-playful-puffr {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  44.8% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.2% { opacity: 1; transform: translate(2px, .6px); animation-timing-function: linear; }
  59.2% { opacity: 1; transform: translate(2.6px, .8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  65.6% { opacity: 0; transform: translate(3.8px, 1px) scale(.7); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-lasso-playful-held {
  0% { opacity: 0; }
  27.2% { opacity: 1; }
  74.4% { opacity: 0; }
}
@keyframes la-lasso-playful-stare {
  0% { opacity: 0; }
  30.4% { opacity: 1; }
  80.8% { opacity: 0; }
}
@keyframes la-lasso-playful-loop0 {
  0% { opacity: 1; }
  24.68% { opacity: 0; }
  81.82%, 100% { opacity: 1; }
}
@keyframes la-lasso-playful-loop1 {
  0% { opacity: 0; }
  24.68% { opacity: 1; }
  26.76% { opacity: 0; }
  79.32% { opacity: 1; }
  81.82% { opacity: 0; }
}
@keyframes la-lasso-playful-loop2 {
  0% { opacity: 0; }
  26.76% { opacity: 1; }
  28.04% { opacity: 0; }
  77.98% { opacity: 1; }
  79.32% { opacity: 0; }
}
@keyframes la-lasso-playful-loop3 {
  0% { opacity: 0; }
  28.04% { opacity: 1; }
  28.98% { opacity: 0; }
  77.04% { opacity: 1; }
  77.98% { opacity: 0; }
}
@keyframes la-lasso-playful-loop4 {
  0% { opacity: 0; }
  28.98% { opacity: 1; }
  29.66% { opacity: 0; }
  76.28% { opacity: 1; }
  77.04% { opacity: 0; }
}
@keyframes la-lasso-playful-loop5 {
  0% { opacity: 0; }
  29.66% { opacity: 1; }
  30.12% { opacity: 0; }
  75.48% { opacity: 1; }
  76.28% { opacity: 0; }
}
@keyframes la-lasso-playful-loop6 {
  0% { opacity: 0; }
  30.12% { opacity: 1; }
  30.38% { opacity: 0; }
  74.24% { opacity: 1; }
  75.48% { opacity: 0; }
}
@keyframes la-lasso-playful-loop7 {
  0% { opacity: 0; }
  30.38% { opacity: 1; }
  74.24% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lasso-playful .la-lasso-playful__fx-bull, .la-lasso-playful .la-lasso-playful__fx-bull-eyes, .la-lasso-playful .la-lasso-playful__fx-puff-l, .la-lasso-playful .la-lasso-playful__fx-puff-r, .la-lasso-playful .la-lasso-playful__fx-neck, .la-lasso-playful .la-lasso-playful__fx-cut, .la-lasso-playful .la-lasso-playful__fx-bull-pupils, .la-lasso-playful .la-lasso-playful__rope, .la-lasso-playful .la-lasso-playful__fx-loop1, .la-lasso-playful .la-lasso-playful__fx-loop2, .la-lasso-playful .la-lasso-playful__fx-loop3, .la-lasso-playful .la-lasso-playful__fx-loop4, .la-lasso-playful .la-lasso-playful__fx-loop5, .la-lasso-playful .la-lasso-playful__fx-loop6, .la-lasso-playful .la-lasso-playful__fx-loop7 { animation: none !important; } }
`

export function LassoPlayfulIcon({ size = 24, animate, className, ...props }: LassoPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ringId = `la-lasso-playful-ring-${uid}`
  const chinId = `la-lasso-playful-chin-${uid}`
  const wrapId = `la-lasso-playful-wrap-${uid}`
  const faceId = `la-lasso-playful-face-${uid}`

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
      className={`la-lasso-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={ringId}>
          <path d="M2-2h20v12a9.2 7 0 0 1-20 0z" />
        </clipPath>
        <mask id={chinId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" stroke="none" />
          <path className="la-lasso-playful__fx-cut" fill="black" stroke="none" d="M8 9h8v6h-8z" />
        </mask>
        <mask id={wrapId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" stroke="none" />
          <path fill="black" stroke="black" strokeWidth={1.800} d="M8.6 4.2h6.8c.6 0 1 .4 1 1v1.6l2.4.3c.2 1.4-1 2.4-2.6 2.2l-.6 1.3.2 2.2a2.2 2.2 0 0 1-2.2 2.2h-3.2a2.2 2.2 0 0 1-2.2-2.2l.2-2.2-.6-1.3C6.200 9.500 5 8.500 5.200 7.100l2.400-.3V5.200c0-.6.4-1 1-1z" />
          <path stroke="black" strokeWidth={3.800} d="M5 15.300c1.500 3.600 12.700 3.600 14.200 0" />
        </mask>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="-4" width="24" height="44">
          <rect y="-4" width="24" height="44" fill="white" stroke="none" />
          <path className="la-lasso-playful__fx-bull-eyes" fill="black" stroke="none" d="M9.4 7.4a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0zM13 7.4a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0 -1.6 0z" />
          <path fill="black" stroke="none" d="M10.3 12.6a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0zM12.5 12.6a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0z" />
        </mask>
      </defs>
      <g clipPath={`url(#${ringId})`}>
        <g className="la-lasso-playful__fx-bull">
          <g mask={`url(#${faceId})`}>
            <path className="la-lasso-playful__fx-bull-horns" d="M9 5.6C6.6 5.8 5.4 4.8 5.6 2.6M15 5.6c2.4.2 3.6-.8 3.4-3" />
            <path className="la-lasso-playful__fx-bull-head" fill="currentColor" stroke="none" d="M8.6 4.2h6.8c.6 0 1 .4 1 1v1.6l2.4.3c.2 1.4-1 2.4-2.6 2.2l-.6 1.3.2 2.2a2.2 2.2 0 0 1-2.2 2.2h-3.2a2.2 2.2 0 0 1-2.2-2.2l.2-2.2-.6-1.3C6.2 9.5 5 8.5 5.2 7.1l2.4-.3V5.2c0-.6.4-1 1-1z" />
          </g>
          <path className="la-lasso-playful__fx-bull-pupils" fill="currentColor" stroke="none" d="M9.5 7.4a0.7 0.7 0 1 0 1.4 0a0.7 0.7 0 1 0 -1.4 0zM13.1 7.4a0.7 0.7 0 1 0 1.4 0a0.7 0.7 0 1 0 -1.4 0z" />
        </g>
      </g>
      <path className="la-lasso-playful__fx-puff-l" d="M8 11.4q-1.6-.5-2.4.9" />
      <path className="la-lasso-playful__fx-puff-r" d="M16 11.4q1.6-.5 2.4.9" />
      <path className="la-lasso-playful__fx-neck" fill="currentColor" stroke="none" mask={`url(#${wrapId})`} d="M8.2 11h7.6v12h-7.6z" />
      <g mask={`url(#${chinId})`}>
        <path className="la-lasso-playful__rope" d="M3.704 14.467a10 8 0 1 1 3.115 2.375" />
        <path className="la-lasso-playful__fx-loop1" d="M4.09 14.49a9.39 7.24 0 1 1 2.68 2.24" />
        <path className="la-lasso-playful__fx-loop2" d="M4.47 14.51a8.77 6.49 0 1 1 2.25 2.1" />
        <path className="la-lasso-playful__fx-loop3" d="M4.86 14.52a8.16 5.73 0 1 1 1.82 1.96" />
        <path className="la-lasso-playful__fx-loop4" d="M5.24 14.54a7.54 4.97 0 1 1 1.39 1.82" />
        <path className="la-lasso-playful__fx-loop5" d="M5.63 14.56a6.93 4.21 0 1 1 .96 1.68" />
        <path className="la-lasso-playful__fx-loop6" d="M6.01 14.58a6.31 3.46 0 1 1 .53 1.54" />
        <path className="la-lasso-playful__fx-loop7" d="M6.4 14.6a5.7 2.7 0 1 1 .1 1.4" />
      </g>
      <path d="M7 22a5 5 0 0 1-2-3.994" />
      <circle cx="5" cy="16" r="2" />
    </svg>
  )
}

export default LassoPlayfulIcon
