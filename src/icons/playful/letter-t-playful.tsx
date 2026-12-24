import { type SVGProps, useId } from 'react'

export interface LetterTPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// T is for T-shirt: the T fills out into one, the bar into sleeves and the stem into the body, a white heart is
// printed on the chest with a thump, and it slims down to a T again.
const css = `
.la-letter-t-playful .la-letter-t-playful__fx-pose { opacity: 0; }
.la-letter-t-playful .la-letter-t-playful__fx-heart { transform-box: view-box; transform-origin: 12px 14px; }
.la-letter-t-playful .la-letter-t-playful__fx-heart { opacity: 0; }
.la-letter-t-playful:hover .la-letter-t-playful__letter, .la-letter-t-playful.la-on .la-letter-t-playful__letter { animation: la-letter-t-playful-letter 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-heart, .la-letter-t-playful.la-on .la-letter-t-playful__fx-heart { animation: la-letter-t-playful-print 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__dip, .la-letter-t-playful.la-on .la-letter-t-playful__dip { animation: la-letter-t-playful-press 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-pose, .la-letter-t-playful.la-on .la-letter-t-playful__fx-pose { animation: la-letter-t-playful-poses 1.25s steps(1, end) both; }
@keyframes la-letter-t-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  96.8%, 100% { opacity: 1; }
}
@keyframes la-letter-t-playful-print {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2%, 67.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  79.2% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  79.28%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-t-playful-press {
  0% { transform: none; animation-timing-function: linear; }
  30.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8%, 100% { transform: none; }
}
@keyframes la-letter-t-playful-poses {
  0% { opacity: 0; transform: none; }
  1.6% { opacity: 1; transform: translateX(0px); }
  4.4% { opacity: 1; transform: translateX(-40px); }
  5.96% { opacity: 1; transform: translateX(-80px); }
  6.94% { opacity: 1; transform: translateX(-120px); }
  7.76% { opacity: 1; transform: translateX(-160px); }
  8.62% { opacity: 1; transform: translateX(-200px); }
  9.58% { opacity: 1; transform: translateX(-200px); }
  10.84% { opacity: 1; transform: translateX(-240px); }
  12.64% { opacity: 1; transform: translateX(-280px); }
  15.88% { opacity: 1; transform: translateX(-320px); }
  77.6% { opacity: 1; transform: translateX(-360px); }
  78.93% { opacity: 1; transform: translateX(-400px); }
  80.27% { opacity: 1; transform: translateX(-280px); }
  81.6% { opacity: 1; transform: translateX(-240px); }
  82.93% { opacity: 1; transform: translateX(-200px); }
  84.27% { opacity: 1; transform: translateX(-160px); }
  85.6% { opacity: 1; transform: translateX(-120px); }
  86.93% { opacity: 1; transform: translateX(-80px); }
  88.27% { opacity: 1; transform: translateX(-40px); }
  89.6% { opacity: 1; transform: translateX(-440px); }
  90.93% { opacity: 1; transform: translateX(-480px); }
  92.27% { opacity: 1; transform: translateX(-520px); }
  93.6% { opacity: 1; transform: translateX(-560px); }
  94.93% { opacity: 1; transform: translateX(0px); }
  96.8%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-t-playful .la-letter-t-playful__fx-pose, .la-letter-t-playful .la-letter-t-playful__letter, .la-letter-t-playful .la-letter-t-playful__fx-heart, .la-letter-t-playful .la-letter-t-playful__dip { animation: none !important; } }
`

export function LetterTPlayfulIcon({ size = 24, animate, className, ...props }: LetterTPlayfulIconProps) {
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
      className={`la-letter-t-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-t-playful-print-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path className="la-letter-t-playful__fx-heart" fill="#000" stroke="none" d="M12 18.3C9.2 16.2 8 14.9 8 13.2a2.1 2.1 0 0 1 4-1.1 2.1 2.1 0 0 1 4 1.1c0 1.7-1.2 3-4 5.1z" />
        </mask>
      </defs>
      <g className="la-letter-t-playful__letter">
        <path d="M12 20V4" />
        <path d="M5 4h14" />
      </g>
      <g className="la-letter-t-playful__dip">
        <g mask={`url(#la-letter-t-playful-print-${uid})`}>
          <g fill="currentColor">
            <path className="la-letter-t-playful__fx-pose" d="M9 4Q12 4 15 4L19 4L19 4L12 4L12 4L12 20L12 20L12 4L12 4L5 4L5 4ZM48.95 3.94Q52 4.33 55.05 3.94L59.14 4.18L59.32 4.73L52.73 4.85L52.66 4.69L52.66 20.06L51.34 20.06L51.34 4.69L51.27 4.85L44.68 4.73L44.86 4.18ZM88.93 3.91Q92 4.51 95.07 3.91L99.22 4.27L99.49 5.13L93.13 5.32L93.02 5.06L93.02 20.09L90.98 20.09L90.98 5.06L90.87 5.32L84.51 5.13L84.78 4.27ZM128.89 3.86Q132 4.77 135.11 3.86L139.33 4.41L139.74 5.7L133.7 5.97L133.53 5.59L133.53 20.14L130.47 20.14L130.47 5.59L130.3 5.97L124.26 5.7L124.67 4.41ZM168.84 3.8Q172 5.12 175.16 3.8L179.48 4.6L180.08 6.49L174.49 6.89L174.25 6.33L174.25 20.2L169.75 20.2L169.75 6.33L169.51 6.89L163.92 6.49L164.52 4.6ZM208.77 3.71Q212 5.61 215.23 3.71L219.69 4.86L220.55 7.56L215.56 8.14L215.22 7.33L215.22 20.29L208.78 20.29L208.78 7.33L208.44 8.14L203.45 7.56L204.31 4.86ZM248.69 3.62Q252 6.14 255.31 3.62L259.92 5.15L261.06 8.73L256.73 9.5L256.28 8.43L256.28 20.38L247.72 20.38L247.72 8.43L247.27 9.5L242.94 8.73L244.08 5.15ZM288.64 3.55Q292 6.52 295.36 3.55L300.08 5.35L301.43 9.57L297.57 10.47L297.04 9.22L297.04 20.45L286.96 20.45L286.96 9.22L286.43 10.47L282.57 9.57L283.92 5.35ZM328.6 3.5Q332 6.8 335.4 3.5L340.2 5.5L341.7 10.2L338.2 11.2L337.6 9.8L337.6 20.5L326.4 20.5L326.4 9.8L325.8 11.2L322.3 10.2L323.8 5.5ZM368.6 3.5Q372 6.79 375.4 3.5L380.2 5.5L381.69 10.18L378.18 11.18L377.58 9.78L377.58 20.5L366.42 20.5L366.42 9.78L365.82 11.18L362.31 10.18L363.8 5.5ZM408.61 3.52Q412 6.72 415.39 3.52L420.16 5.45L421.62 10.01L418.01 10.98L417.43 9.62L417.43 20.48L406.57 20.48L406.57 9.62L405.99 10.98L402.38 10.01L403.84 5.45ZM448.97 3.96Q452 4.2 455.03 3.96L459.09 4.11L459.2 4.45L452.45 4.52L452.41 4.42L452.41 20.04L451.59 20.04L451.59 4.42L451.55 4.52L444.8 4.45L444.91 4.11ZM488.98 3.98Q492 4.11 495.02 3.98L499.05 4.06L499.11 4.25L492.25 4.29L492.23 4.24L492.23 20.02L491.77 20.02L491.77 4.24L491.75 4.29L484.89 4.25L484.95 4.06ZM528.99 3.99Q532 4.05 535.01 3.99L539.02 4.03L539.05 4.12L532.12 4.14L532.11 4.11L532.11 20.01L531.89 20.01L531.89 4.11L531.88 4.14L524.95 4.12L524.98 4.03ZM569 4Q572 4.02 575 4L579.01 4.01L579.02 4.04L572.04 4.05L572.04 4.04L572.04 20L571.96 20L571.96 4.04L571.96 4.05L564.98 4.04L564.99 4.01Z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterTPlayfulIcon
