import { type SVGProps, useId } from 'react'

export interface LetterGPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// G is for ghost: the G pops into a ghost, its hem ripples as it hovers, it peers left, it peers right, and then,
// boo, it throws its mouth wide open; the next moment there is only a G.
const css = `
.la-letter-g-playful .la-letter-g-playful__letter { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-g-playful .la-letter-g-playful__fx-ghost { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-g-playful .la-letter-g-playful__fx-ghost { opacity: 0; }
.la-letter-g-playful .la-letter-g-playful__eye-a, .la-letter-g-playful .la-letter-g-playful__eye-b, .la-letter-g-playful .la-letter-g-playful__fx-mouth { transform-box: fill-box; transform-origin: center; }
.la-letter-g-playful .la-letter-g-playful__fx-mouth { opacity: 0; }
.la-letter-g-playful .la-letter-g-playful__fx-hem0, .la-letter-g-playful .la-letter-g-playful__fx-hem1, .la-letter-g-playful .la-letter-g-playful__fx-hem2, .la-letter-g-playful .la-letter-g-playful__fx-hem3, .la-letter-g-playful .la-letter-g-playful__fx-hem4 { opacity: 0; }
.la-letter-g-playful:hover .la-letter-g-playful__letter, .la-letter-g-playful.la-on .la-letter-g-playful__letter { animation: la-letter-g-playful-letter 1.25s both; }
.la-letter-g-playful:hover .la-letter-g-playful__fx-ghost, .la-letter-g-playful.la-on .la-letter-g-playful__fx-ghost { animation: la-letter-g-playful-thing 1.25s both; }
.la-letter-g-playful:hover .la-letter-g-playful__eyes, .la-letter-g-playful.la-on .la-letter-g-playful__eyes { animation: la-letter-g-playful-peer 1.25s both; }
.la-letter-g-playful:hover .la-letter-g-playful__eye-a, .la-letter-g-playful.la-on .la-letter-g-playful__eye-a { animation: la-letter-g-playful-wide 1.25s both; }
.la-letter-g-playful:hover .la-letter-g-playful__eye-b, .la-letter-g-playful.la-on .la-letter-g-playful__eye-b { animation: la-letter-g-playful-wide 1.25s both; }
.la-letter-g-playful:hover .la-letter-g-playful__fx-mouth, .la-letter-g-playful.la-on .la-letter-g-playful__fx-mouth { animation: la-letter-g-playful-boo 1.25s both; }
.la-letter-g-playful:hover .la-letter-g-playful__hover, .la-letter-g-playful.la-on .la-letter-g-playful__hover { animation: la-letter-g-playful-hover 1.25s both; }
.la-letter-g-playful:hover .la-letter-g-playful__fx-hem0, .la-letter-g-playful.la-on .la-letter-g-playful__fx-hem0 { animation: la-letter-g-playful-hem0 1.25s steps(1, end) both; }
.la-letter-g-playful:hover .la-letter-g-playful__fx-hem1, .la-letter-g-playful.la-on .la-letter-g-playful__fx-hem1 { animation: la-letter-g-playful-hem1 1.25s steps(1, end) both; }
.la-letter-g-playful:hover .la-letter-g-playful__fx-hem2, .la-letter-g-playful.la-on .la-letter-g-playful__fx-hem2 { animation: la-letter-g-playful-hem2 1.25s steps(1, end) both; }
.la-letter-g-playful:hover .la-letter-g-playful__fx-hem3, .la-letter-g-playful.la-on .la-letter-g-playful__fx-hem3 { animation: la-letter-g-playful-hem3 1.25s steps(1, end) both; }
.la-letter-g-playful:hover .la-letter-g-playful__fx-hem4, .la-letter-g-playful.la-on .la-letter-g-playful__fx-hem4 { animation: la-letter-g-playful-hem4 1.25s steps(1, end) both; }
@keyframes la-letter-g-playful-letter {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  4.8% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.88% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  84.8% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.2%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-g-playful-thing {
  0% { opacity: 0; transform: scale(0.6); animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2% { opacity: 1; transform: none; animation-timing-function: linear; }
  80.8% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8% { opacity: 1; transform: scale(0.6); animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 0; transform: scale(0.6); }
}
@keyframes la-letter-g-playful-peer {
  0% { transform: none; animation-timing-function: linear; }
  18.4% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.8% { transform: translate(-2px, 0px); animation-timing-function: linear; }
  36% { transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.2% { transform: translate(2px, 0px); animation-timing-function: linear; }
  54.4% { transform: translate(2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.2% { transform: translate(0px, -0.8px); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-g-playful-wide {
  0% { transform: none; animation-timing-function: linear; }
  55.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: scale(1.25); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-g-playful-boo {
  0% { opacity: 0; transform: scale(0.2); animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.6%, 100% { opacity: 1; transform: none; }
}
@keyframes la-letter-g-playful-hover {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.2% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { transform: translate(0px, -0.8px); animation-timing-function: linear; }
  80% { transform: translate(0px, -0.8px); animation-timing-function: steps(1, end); }
  88%, 100% { transform: none; }
}
@keyframes la-letter-g-playful-hem0 {
  0% { opacity: 1; }
  2.04% { opacity: 0; }
  16.64% { opacity: 1; }
  22.84% { opacity: 0; }
  37.44% { opacity: 1; }
  43.64% { opacity: 0; }
  58.24% { opacity: 1; }
  64.44% { opacity: 0; }
  79.04%, 100% { opacity: 1; }
}
@keyframes la-letter-g-playful-hem1 {
  0% { opacity: 0; }
  2.04% { opacity: 1; }
  3.16% { opacity: 0; }
  14.62% { opacity: 1; }
  16.64% { opacity: 0; }
  22.84% { opacity: 1; }
  23.96% { opacity: 0; }
  35.42% { opacity: 1; }
  37.44% { opacity: 0; }
  43.64% { opacity: 1; }
  44.76% { opacity: 0; }
  56.22% { opacity: 1; }
  58.24% { opacity: 0; }
  64.44% { opacity: 1; }
  65.56% { opacity: 0; }
  77.02% { opacity: 1; }
  79.04% { opacity: 0; }
}
@keyframes la-letter-g-playful-hem2 {
  0% { opacity: 0; }
  3.16% { opacity: 1; }
  4.22% { opacity: 0; }
  13.56% { opacity: 1; }
  14.62% { opacity: 0; }
  23.96% { opacity: 1; }
  25.02% { opacity: 0; }
  34.36% { opacity: 1; }
  35.42% { opacity: 0; }
  44.76% { opacity: 1; }
  45.82% { opacity: 0; }
  55.16% { opacity: 1; }
  56.22% { opacity: 0; }
  65.56% { opacity: 1; }
  66.62% { opacity: 0; }
  75.96% { opacity: 1; }
  77.02% { opacity: 0; }
}
@keyframes la-letter-g-playful-hem3 {
  0% { opacity: 0; }
  4.22% { opacity: 1; }
  6.24% { opacity: 0; }
  12.44% { opacity: 1; }
  13.56% { opacity: 0; }
  25.02% { opacity: 1; }
  27.04% { opacity: 0; }
  33.24% { opacity: 1; }
  34.36% { opacity: 0; }
  45.82% { opacity: 1; }
  47.84% { opacity: 0; }
  54.04% { opacity: 1; }
  55.16% { opacity: 0; }
  66.62% { opacity: 1; }
  68.64% { opacity: 0; }
  74.84% { opacity: 1; }
  75.96% { opacity: 0; }
}
@keyframes la-letter-g-playful-hem4 {
  0% { opacity: 0; }
  6.24% { opacity: 1; }
  12.44% { opacity: 0; }
  27.04% { opacity: 1; }
  33.24% { opacity: 0; }
  47.84% { opacity: 1; }
  54.04% { opacity: 0; }
  68.64% { opacity: 1; }
  74.84% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-g-playful .la-letter-g-playful__letter, .la-letter-g-playful .la-letter-g-playful__fx-ghost, .la-letter-g-playful .la-letter-g-playful__eyes, .la-letter-g-playful .la-letter-g-playful__eye-a, .la-letter-g-playful .la-letter-g-playful__eye-b, .la-letter-g-playful .la-letter-g-playful__fx-mouth, .la-letter-g-playful .la-letter-g-playful__hover, .la-letter-g-playful .la-letter-g-playful__fx-hem0, .la-letter-g-playful .la-letter-g-playful__fx-hem1, .la-letter-g-playful .la-letter-g-playful__fx-hem2, .la-letter-g-playful .la-letter-g-playful__fx-hem3, .la-letter-g-playful .la-letter-g-playful__fx-hem4 { animation: none !important; } }
`

export function LetterGPlayfulIcon({ size = 24, animate, className, ...props }: LetterGPlayfulIconProps) {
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
      className={`la-letter-g-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-g-playful-face-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g fill="#000" stroke="none">
            <g className="la-letter-g-playful__eyes">
              <ellipse className="la-letter-g-playful__eye-a" cx="9.2" cy="9.8" rx="1.4" ry="2" />
              <ellipse className="la-letter-g-playful__eye-b" cx="14.8" cy="9.8" rx="1.4" ry="2" />
            </g>
            <ellipse className="la-letter-g-playful__fx-mouth" cx="12" cy="15.6" rx="2.2" ry="2.6" />
          </g>
        </mask>
      </defs>
      <path className="la-letter-g-playful__letter" d="M19 6.708a8 8 0 1 0-.526 11.126c.355-.333.526-.811.526-1.299V13a1 1 0 0 0-1-1h-4" />
      <g className="la-letter-g-playful__fx-ghost">
        <g className="la-letter-g-playful__hover">
          <g mask={`url(#la-letter-g-playful-face-${uid})`}>
            <g fill="currentColor" stroke="none">
              <path d="M12 2.4a7.8 7.8 0 0 0-7.8 7.8v9.3h15.6v-9.3A7.8 7.8 0 0 0 12 2.4z" className="la-letter-g-playful__fx-ghost-bit" />
              <path className="la-letter-g-playful__fx-hem0" d="M4.2 19V20.5C4.2 22 5.6 22.2 6.5 21.2 7.6 20 8.6 20 9.6 21.2 11 22.6 13 22.6 14.4 21.2 15.4 20 16.4 20 17.5 21.2 18.4 22.2 19.8 22 19.8 20.5V19Z" />
              <path className="la-letter-g-playful__fx-hem1" d="M4.2 19V20.5C4.2 21.75 5.6 21.6 6.5 21 7.6 20.3 8.6 20.65 9.6 21.35 11 22.05 13 22.05 14.4 21.35 15.4 20.65 16.4 20.3 17.5 21 18.4 21.6 19.8 21.75 19.8 20.5V19Z" />
              <path className="la-letter-g-playful__fx-hem2" d="M4.2 19V20.5C4.2 21.5 5.6 21 6.5 20.8 7.6 20.6 8.6 21.3 9.6 21.5 11 21.5 13 21.5 14.4 21.5 15.4 21.3 16.4 20.6 17.5 20.8 18.4 21 19.8 21.5 19.8 20.5V19Z" />
              <path className="la-letter-g-playful__fx-hem3" d="M4.2 19V20.5C4.2 21.25 5.6 20.4 6.5 20.6 7.6 20.9 8.6 21.95 9.6 21.65 11 20.95 13 20.95 14.4 21.65 15.4 21.95 16.4 20.9 17.5 20.6 18.4 20.4 19.8 21.25 19.8 20.5V19Z" />
              <path className="la-letter-g-playful__fx-hem4" d="M4.2 19V20.5C4.2 21 5.6 19.8 6.5 20.4 7.6 21.2 8.6 22.6 9.6 21.8 11 20.4 13 20.4 14.4 21.8 15.4 22.6 16.4 21.2 17.5 20.4 18.4 19.8 19.8 21 19.8 20.5V19Z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default LetterGPlayfulIcon
