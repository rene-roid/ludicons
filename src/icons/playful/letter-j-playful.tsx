import { type SVGProps, useId } from 'react'

export interface LetterJPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// J is for jellyfish: the hook of the J uncurls into a long tentacle, a big dark bell with two bright eyes puffs up
// on top of it and three more tentacles drop out, and it swims, squeeze and glide, squeeze and glide; then it all
// curls up into a J again.
const css = `
.la-letter-j-playful .la-letter-j-playful__fx-pose { opacity: 0; }
.la-letter-j-playful .la-letter-j-playful__swim { transform-box: view-box; transform-origin: 12px 10px; }
.la-letter-j-playful .la-letter-j-playful__bell { transform-box: view-box; transform-origin: 12px 11px; }
.la-letter-j-playful .la-letter-j-playful__fx-bell { transform-box: view-box; transform-origin: 12px 11px; }
.la-letter-j-playful .la-letter-j-playful__fx-one, .la-letter-j-playful .la-letter-j-playful__fx-two, .la-letter-j-playful .la-letter-j-playful__fx-three, .la-letter-j-playful .la-letter-j-playful__fx-bell { opacity: 0; }
.la-letter-j-playful:hover .la-letter-j-playful__letter, .la-letter-j-playful.la-on .la-letter-j-playful__letter { animation: la-letter-j-playful-letter 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-bell, .la-letter-j-playful.la-on .la-letter-j-playful__fx-bell { animation: la-letter-j-playful-show-bell 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__bell, .la-letter-j-playful.la-on .la-letter-j-playful__bell { animation: la-letter-j-playful-bell 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__swim, .la-letter-j-playful.la-on .la-letter-j-playful__swim { animation: la-letter-j-playful-swim 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-one, .la-letter-j-playful.la-on .la-letter-j-playful__fx-one { animation: la-letter-j-playful-show-one 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-two, .la-letter-j-playful.la-on .la-letter-j-playful__fx-two { animation: la-letter-j-playful-show-two 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-three, .la-letter-j-playful.la-on .la-letter-j-playful__fx-three { animation: la-letter-j-playful-show-three 1.5s both; }
.la-letter-j-playful:hover .la-letter-j-playful__fx-pose, .la-letter-j-playful.la-on .la-letter-j-playful__fx-pose { animation: la-letter-j-playful-poses 1.5s steps(1, end) both; }
@keyframes la-letter-j-playful-letter {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.33% { opacity: 0; animation-timing-function: steps(1, end); }
  97%, 100% { opacity: 1; }
}
@keyframes la-letter-j-playful-show-bell {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: none; animation-timing-function: linear; }
  76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  86% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  86.07%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-letter-j-playful-bell {
  0% { transform: none; animation-timing-function: linear; }
  24% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.333% { transform: scale(.84, 1.1); animation-timing-function: ease-in-out; }
  44% { transform: none; animation-timing-function: linear; }
  46.667% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: scale(.84, 1.1); animation-timing-function: ease-in-out; }
  66.667%, 100% { transform: none; }
}
@keyframes la-letter-j-playful-swim {
  0% { transform: none; animation-timing-function: linear; }
  15.333% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.667% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.667% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.333% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { transform: translateY(-.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.333%, 100% { transform: none; }
}
@keyframes la-letter-j-playful-show-one {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  72.67% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80.33% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  80.4%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@keyframes la-letter-j-playful-show-two {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  18% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  72.67% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80.33% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  80.4%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@keyframes la-letter-j-playful-show-three {
  0% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: linear; }
  72.67% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  80.33% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  80.4%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@keyframes la-letter-j-playful-poses {
  0% { opacity: 0; transform: none; }
  1.33% { opacity: 1; transform: translateX(0px); }
  3.21% { opacity: 1; transform: translateX(-40px); }
  4.27% { opacity: 1; transform: translateX(-80px); }
  4.93% { opacity: 1; transform: translateX(-120px); }
  5.45% { opacity: 1; transform: translateX(-120px); }
  5.97% { opacity: 1; transform: translateX(-160px); }
  6.53% { opacity: 1; transform: translateX(-160px); }
  7.21% { opacity: 1; transform: translateX(-200px); }
  8.07% { opacity: 1; transform: translateX(-240px); }
  9.31% { opacity: 1; transform: translateX(-240px); }
  11.51% { opacity: 1; transform: translateX(-280px); }
  19.77% { opacity: 1; transform: translateX(-320px); }
  23.01% { opacity: 1; transform: translateX(-360px); }
  25.67% { opacity: 1; transform: translateX(-400px); }
  28.91% { opacity: 1; transform: translateX(-440px); }
  36.13% { opacity: 1; transform: translateX(-400px); }
  38.17% { opacity: 1; transform: translateX(-360px); }
  39.85% { opacity: 1; transform: translateX(-320px); }
  41.89% { opacity: 1; transform: translateX(-280px); }
  47.47% { opacity: 1; transform: translateX(-320px); }
  49.51% { opacity: 1; transform: translateX(-360px); }
  51.17% { opacity: 1; transform: translateX(-400px); }
  53.23% { opacity: 1; transform: translateX(-440px); }
  58.79% { opacity: 1; transform: translateX(-400px); }
  60.85% { opacity: 1; transform: translateX(-360px); }
  62.51% { opacity: 1; transform: translateX(-320px); }
  64.55% { opacity: 1; transform: translateX(-280px); }
  82.33% { opacity: 1; transform: translateX(-480px); }
  83.44% { opacity: 1; transform: translateX(-520px); }
  84.56% { opacity: 1; transform: translateX(-240px); }
  85.67% { opacity: 1; transform: translateX(-200px); }
  86.78% { opacity: 1; transform: translateX(-160px); }
  87.89% { opacity: 1; transform: translateX(-120px); }
  89% { opacity: 1; transform: translateX(-80px); }
  90.11% { opacity: 1; transform: translateX(-560px); }
  91.22% { opacity: 1; transform: translateX(-40px); }
  92.33% { opacity: 1; transform: translateX(-600px); }
  93.44% { opacity: 1; transform: translateX(-640px); }
  94.56% { opacity: 1; transform: translateX(-680px); }
  95.67% { opacity: 1; transform: translateX(0px); }
  97%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-j-playful .la-letter-j-playful__fx-pose, .la-letter-j-playful .la-letter-j-playful__letter, .la-letter-j-playful .la-letter-j-playful__fx-bell, .la-letter-j-playful .la-letter-j-playful__bell, .la-letter-j-playful .la-letter-j-playful__swim, .la-letter-j-playful .la-letter-j-playful__fx-one, .la-letter-j-playful .la-letter-j-playful__fx-two, .la-letter-j-playful .la-letter-j-playful__fx-three { animation: none !important; } }
`

export function LetterJPlayfulIcon({ size = 24, animate, className, ...props }: LetterJPlayfulIconProps) {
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
      className={`la-letter-j-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-letter-j-playful-eyes-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle cx="9.2" cy="8" r="1.3" fill="#000" stroke="none" />
          <circle cx="14.8" cy="8" r="1.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-letter-j-playful__letter" d="M17 4v11a5 5 0 0 1-10 0" />
      <g className="la-letter-j-playful__swim">
        <path className="la-letter-j-playful__fx-one" pathLength={1} d="M7.5 11C8.8 13 8.8 14 7.5 15.7C6.2 17.3 6.2 18.3 7.5 20" />
        <path className="la-letter-j-playful__fx-two" pathLength={1} d="M10.5 11C11.8 13 11.8 14 10.5 15.7C9.2 17.3 9.2 18.3 10.5 20" />
        <path className="la-letter-j-playful__fx-three" pathLength={1} d="M13.5 11C14.8 13 14.8 14 13.5 15.7C12.2 17.3 12.2 18.3 13.5 20" />
        <path className="la-letter-j-playful__fx-pose" d="M17 4.01C17 7.5 17 11.5 17 15C17 17.76 14.76 20 12 20C9.25 20 7.01 17.76 7.01 15M56.96 4.61C57.08 7.93 57.08 11.72 56.96 15.04C56.84 17.69 54.79 19.87 52.39 20C49.87 20.03 47.82 18.01 47.82 15.52M96.89 5.57C97.2 8.62 97.2 12.06 96.89 15.11C96.57 17.59 94.84 19.66 93.01 20C90.87 20.07 89.13 18.4 89.13 16.35M136.83 6.39C137.31 9.21 137.31 12.35 136.83 15.17C136.35 17.5 134.88 19.49 133.54 20C131.72 20.1 130.25 18.73 130.25 17.05M176.75 7.57C177.46 10.05 177.46 12.77 176.75 15.25C176.03 17.37 174.93 19.24 174.29 20C172.94 20.15 171.84 19.21 171.84 18.06M216.64 9.01C217.64 11.08 217.64 13.29 216.64 15.36C215.64 17.22 215 18.93 215.22 20C214.43 20.21 213.8 19.79 213.8 19.29M256.56 10.15C257.79 11.89 257.79 13.7 256.56 15.44C255.33 17.09 255.06 18.68 255.95 20C255.62 20.26 255.35 20.26 255.35 20.27M296.5 11C297.9 12.5 297.9 14 296.5 15.5C295.1 17 295.1 18.5 296.5 20C296.5 20.3 296.5 20.6 296.5 21M336.5 11C337.2 12.5 337.2 14 336.5 15.5C335.8 17 335.8 18.5 336.5 20C336.5 20.3 336.5 20.6 336.5 21M376.5 11C376.5 12.5 376.5 14 376.5 15.5C376.5 17 376.5 18.5 376.5 20C376.5 20.3 376.5 20.6 376.5 21M416.5 11C415.8 12.5 415.8 14 416.5 15.5C417.2 17 417.2 18.5 416.5 20C416.5 20.3 416.5 20.6 416.5 21M456.5 11C455.1 12.5 455.1 14 456.5 15.5C457.9 17 457.9 18.5 456.5 20C456.5 20.3 456.5 20.6 456.5 21M496.5 10.98C497.9 12.48 497.9 13.99 496.5 15.5C495.11 17 495.1 18.5 496.49 20C496.48 20.3 496.47 20.59 496.47 20.98M536.52 10.75C537.87 12.32 537.87 13.91 536.52 15.48C535.17 17.03 535.09 18.55 536.34 20C536.24 20.29 536.16 20.5 536.16 20.79M576.93 5C577.13 8.22 577.13 11.86 576.93 15.07C576.73 17.65 574.81 19.79 572.64 20C570.28 20.04 568.36 18.17 568.36 15.86M616.98 4.34C617.04 7.74 617.04 11.62 616.98 15.02C616.91 17.72 614.78 19.93 612.22 20C609.59 20.01 607.46 17.9 607.46 15.29M656.99 4.16C657.02 7.61 657.02 11.56 656.99 15.01C656.96 17.74 654.77 19.97 652.1 20C649.4 20.01 647.22 17.82 647.22 15.14M697 4.05C697.01 7.54 697.01 11.52 697 15C696.99 17.75 694.76 19.99 692.03 20C689.3 20 687.07 17.78 687.07 15.05" />
        <g className="la-letter-j-playful__bell">
          <path className="la-letter-j-playful__fx-bell" mask={`url(#la-letter-j-playful-eyes-${uid})`} fill="currentColor" d="M5 11.2a7 7.7 0 0 1 14 0c-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0-1.2 1-2.3 1-3.5 0z" />
        </g>
      </g>
    </svg>
  )
}

export default LetterJPlayfulIcon
