import { type SVGProps, useId } from 'react'

export interface LetterTPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// T is for T-shirt: the T fills out into one, the bar into sleeves and the stem into the body, a white heart is
// printed on the chest with a thump, and it slims down to a T again.
const css = `
.la-letter-t-playful .la-letter-t-playful__fx-heart { transform-box: view-box; transform-origin: 12px 14px; }
.la-letter-t-playful .la-letter-t-playful__fx-heart { opacity: 0; }
.la-letter-t-playful .la-letter-t-playful__fx-shirt0, .la-letter-t-playful .la-letter-t-playful__fx-shirt1, .la-letter-t-playful .la-letter-t-playful__fx-shirt2, .la-letter-t-playful .la-letter-t-playful__fx-shirt3, .la-letter-t-playful .la-letter-t-playful__fx-shirt4, .la-letter-t-playful .la-letter-t-playful__fx-shirt5, .la-letter-t-playful .la-letter-t-playful__fx-shirt6, .la-letter-t-playful .la-letter-t-playful__fx-shirt7, .la-letter-t-playful .la-letter-t-playful__fx-shirt8, .la-letter-t-playful .la-letter-t-playful__fx-shirt9 { opacity: 0; }
.la-letter-t-playful:hover .la-letter-t-playful__letter, .la-letter-t-playful.la-on .la-letter-t-playful__letter { animation: la-letter-t-playful-letter 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-heart, .la-letter-t-playful.la-on .la-letter-t-playful__fx-heart { animation: la-letter-t-playful-print 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__dip, .la-letter-t-playful.la-on .la-letter-t-playful__dip { animation: la-letter-t-playful-press 1.25s both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt0, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt0 { animation: la-letter-t-playful-shirt0 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt1, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt1 { animation: la-letter-t-playful-shirt1 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt2, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt2 { animation: la-letter-t-playful-shirt2 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt3, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt3 { animation: la-letter-t-playful-shirt3 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt4, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt4 { animation: la-letter-t-playful-shirt4 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt5, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt5 { animation: la-letter-t-playful-shirt5 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt6, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt6 { animation: la-letter-t-playful-shirt6 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt7, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt7 { animation: la-letter-t-playful-shirt7 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt8, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt8 { animation: la-letter-t-playful-shirt8 1.25s steps(1, end) both; }
.la-letter-t-playful:hover .la-letter-t-playful__fx-shirt9, .la-letter-t-playful.la-on .la-letter-t-playful__fx-shirt9 { animation: la-letter-t-playful-shirt9 1.25s steps(1, end) both; }
@keyframes la-letter-t-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  97.6%, 100% { opacity: 1; }
}
@keyframes la-letter-t-playful-print {
  0% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  69.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  76.08%, 100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-letter-t-playful-press {
  0% { transform: none; animation-timing-function: linear; }
  30.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: translate(0px, 1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.8%, 100% { transform: none; }
}
@keyframes la-letter-t-playful-shirt0 {
  0% { opacity: 0; }
  1.6% { opacity: 1; }
  4.4% { opacity: 0; }
  91.6% { opacity: 1; }
  97.6% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt1 {
  0% { opacity: 0; }
  4.4% { opacity: 1; }
  5.96% { opacity: 0; }
  88.24% { opacity: 1; }
  91.6% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt2 {
  0% { opacity: 0; }
  5.96% { opacity: 1; }
  6.94% { opacity: 0; }
  86.38% { opacity: 1; }
  88.24% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt3 {
  0% { opacity: 0; }
  6.94% { opacity: 1; }
  7.76% { opacity: 0; }
  85.08% { opacity: 1; }
  86.38% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt4 {
  0% { opacity: 0; }
  7.76% { opacity: 1; }
  8.62% { opacity: 0; }
  84.06% { opacity: 1; }
  85.08% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt5 {
  0% { opacity: 0; }
  8.62% { opacity: 1; }
  9.58% { opacity: 0; }
  83.18% { opacity: 1; }
  84.06% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt6 {
  0% { opacity: 0; }
  9.58% { opacity: 1; }
  10.84% { opacity: 0; }
  82.34% { opacity: 1; }
  83.18% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt7 {
  0% { opacity: 0; }
  10.84% { opacity: 1; }
  12.64% { opacity: 0; }
  81.32% { opacity: 1; }
  82.34% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt8 {
  0% { opacity: 0; }
  12.64% { opacity: 1; }
  15.88% { opacity: 0; }
  79.7% { opacity: 1; }
  81.32% { opacity: 0; }
}
@keyframes la-letter-t-playful-shirt9 {
  0% { opacity: 0; }
  15.88% { opacity: 1; }
  79.7% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-t-playful .la-letter-t-playful__letter, .la-letter-t-playful .la-letter-t-playful__fx-heart, .la-letter-t-playful .la-letter-t-playful__dip, .la-letter-t-playful .la-letter-t-playful__fx-shirt0, .la-letter-t-playful .la-letter-t-playful__fx-shirt1, .la-letter-t-playful .la-letter-t-playful__fx-shirt2, .la-letter-t-playful .la-letter-t-playful__fx-shirt3, .la-letter-t-playful .la-letter-t-playful__fx-shirt4, .la-letter-t-playful .la-letter-t-playful__fx-shirt5, .la-letter-t-playful .la-letter-t-playful__fx-shirt6, .la-letter-t-playful .la-letter-t-playful__fx-shirt7, .la-letter-t-playful .la-letter-t-playful__fx-shirt8, .la-letter-t-playful .la-letter-t-playful__fx-shirt9 { animation: none !important; } }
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
            <path className="la-letter-t-playful__fx-shirt0" d="M9 4Q12 4 15 4L19 4L19 4L12 4L12 4L12 20L12 20L12 4L12 4L5 4L5 4Z" />
            <path className="la-letter-t-playful__fx-shirt1" d="M8.96 3.94Q12 4.31 15.04 3.94L19.13 4.17L19.3 4.69L12.69 4.8L12.62 4.64L12.62 20.06L11.38 20.06L11.38 4.64L11.31 4.8L4.7 4.69L4.87 4.17Z" />
            <path className="la-letter-t-playful__fx-shirt2" d="M8.91 3.89Q12 4.62 15.09 3.89L19.27 4.33L19.6 5.38L13.38 5.6L13.24 5.29L13.24 20.11L10.76 20.11L10.76 5.29L10.62 5.6L4.4 5.38L4.73 4.33Z" />
            <path className="la-letter-t-playful__fx-shirt3" d="M8.87 3.83Q12 4.93 15.13 3.83L19.4 4.5L19.9 6.07L14.07 6.4L13.87 5.93L13.87 20.17L10.13 20.17L10.13 5.93L9.93 6.4L4.1 6.07L4.6 4.5Z" />
            <path className="la-letter-t-playful__fx-shirt4" d="M8.82 3.78Q12 5.24 15.18 3.78L19.53 4.67L20.2 6.76L14.76 7.2L14.49 6.58L14.49 20.22L9.51 20.22L9.51 6.58L9.24 7.2L3.8 6.76L4.47 4.67Z" />
            <path className="la-letter-t-playful__fx-shirt5" d="M8.78 3.72Q12 5.56 15.22 3.72L19.67 4.83L20.5 7.44L15.44 8L15.11 7.22L15.11 20.28L8.89 20.28L8.89 7.22L8.56 8L3.5 7.44L4.33 4.83Z" />
            <path className="la-letter-t-playful__fx-shirt6" d="M8.73 3.67Q12 5.87 15.27 3.67L19.8 5L20.8 8.13L16.13 8.8L15.73 7.87L15.73 20.33L8.27 20.33L8.27 7.87L7.87 8.8L3.2 8.13L4.2 5Z" />
            <path className="la-letter-t-playful__fx-shirt7" d="M8.69 3.61Q12 6.18 15.31 3.61L19.93 5.17L21.1 8.82L16.82 9.6L16.36 8.51L16.36 20.39L7.64 20.39L7.64 8.51L7.18 9.6L2.9 8.82L4.07 5.17Z" />
            <path className="la-letter-t-playful__fx-shirt8" d="M8.64 3.56Q12 6.49 15.36 3.56L20.07 5.33L21.4 9.51L17.51 10.4L16.98 9.16L16.98 20.44L7.02 20.44L7.02 9.16L6.49 10.4L2.6 9.51L3.93 5.33Z" />
            <path className="la-letter-t-playful__fx-shirt9" d="M8.6 3.5Q12 6.8 15.4 3.5L20.2 5.5L21.7 10.2L18.2 11.2L17.6 9.8L17.6 20.5L6.4 20.5L6.4 9.8L5.8 11.2L2.3 10.2L3.8 5.5Z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterTPlayfulIcon
