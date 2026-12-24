import { type SVGProps, useId } from 'react'

export interface IvBagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A fresh bag: it is dark and full to the brim, and drips into the line in three glugs; with each one an air bubble
// wobbles up through it, the level drops, and a gulp of medicine runs along the tube. Then it is refilled.
const css = `
.la-iv-bag { overflow: visible; }
.la-iv-bag__fx-dose, .la-iv-bag__fx-gulp-a, .la-iv-bag__fx-gulp-b, .la-iv-bag__fx-gulp-c { opacity: 0; }
.la-iv-bag__fx-gulp-a, .la-iv-bag__fx-gulp-b, .la-iv-bag__fx-gulp-c { transform-box: view-box; transform-origin: 0 0; }
.la-iv-bag__fx-air-a, .la-iv-bag__fx-air-b, .la-iv-bag__fx-air-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-iv-bag:hover .la-iv-bag__level, .la-iv-bag.la-on .la-iv-bag__level { animation: la-iv-bag-level 1.2s both; }
.la-iv-bag:hover .la-iv-bag__fx-dose, .la-iv-bag.la-on .la-iv-bag__fx-dose { animation: la-iv-bag-dose 1.2s both; }
.la-iv-bag:hover .la-iv-bag__fx-air-a, .la-iv-bag.la-on .la-iv-bag__fx-air-a { animation: la-iv-bag-air-a 1.2s both; }
.la-iv-bag:hover .la-iv-bag__fx-air-b, .la-iv-bag.la-on .la-iv-bag__fx-air-b { animation: la-iv-bag-air-b 1.2s both; }
.la-iv-bag:hover .la-iv-bag__fx-air-c, .la-iv-bag.la-on .la-iv-bag__fx-air-c { animation: la-iv-bag-air-c 1.2s both; }
.la-iv-bag:hover .la-iv-bag__fx-gulp-a, .la-iv-bag.la-on .la-iv-bag__fx-gulp-a { animation: la-iv-bag-gulp-a 1.2s both; }
.la-iv-bag:hover .la-iv-bag__fx-gulp-b, .la-iv-bag.la-on .la-iv-bag__fx-gulp-b { animation: la-iv-bag-gulp-b 1.2s both; }
.la-iv-bag:hover .la-iv-bag__fx-gulp-c, .la-iv-bag.la-on .la-iv-bag__fx-gulp-c { animation: la-iv-bag-gulp-c 1.2s both; }
@keyframes la-iv-bag-level {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  71.75% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { opacity: 1; transform: none; }
}
@keyframes la-iv-bag-dose {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { opacity: 1; transform: translateY(-7px); }
  25% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.5% { opacity: 1; transform: translateY(-2.5px); }
  41.67% { opacity: 1; transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.17% { opacity: 1; transform: translateY(2.5px); }
  58.33% { opacity: 1; transform: translateY(2.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.83% { opacity: 1; transform: translateY(9px); }
  71.67%, 100% { opacity: 0; transform: translateY(9px); }
}
@keyframes la-iv-bag-air-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23.33% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.17% { opacity: 1; transform: translateY(-10px) scale(1.15); animation-timing-function: steps(1, end); }
  39.25%, 100% { opacity: 0; transform: none; }
}
@keyframes la-iv-bag-air-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { opacity: 1; transform: translateY(-7px) scale(1.15); animation-timing-function: steps(1, end); }
  55.92%, 100% { opacity: 0; transform: none; }
}
@keyframes la-iv-bag-air-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.83% { opacity: 1; transform: translateY(-3px) scale(1.15); animation-timing-function: steps(1, end); }
  70.92%, 100% { opacity: 0; transform: none; }
}
@keyframes la-iv-bag-gulp-a {
  0% { opacity: 0; transform: translate(12px, 16.5px) scale(.6); animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: translate(12px, 16.5px) scale(0.6); animation-timing-function: linear; }
  31.67% { opacity: 1; transform: translate(12px, 19.6px) scale(1); animation-timing-function: linear; }
  34.58% { opacity: 1; transform: translate(12.6px, 21.4px) scale(1); animation-timing-function: linear; }
  37.5% { opacity: 1; transform: translate(14.4px, 22px) scale(1); animation-timing-function: linear; }
  41.25% { opacity: 1; transform: translate(17.5px, 22px) scale(1); animation-timing-function: linear; }
  45.42% { opacity: 1; transform: translate(20.6px, 22px) scale(0.9); animation-timing-function: linear; }
  48.33% { opacity: 1; transform: translate(21.4px, 22px) scale(0.2); animation-timing-function: steps(1, end); }
  48.42%, 100% { opacity: 0; transform: translate(21.4px, 22px) scale(.2); }
}
@keyframes la-iv-bag-gulp-b {
  0% { opacity: 0; transform: translate(12px, 16.5px) scale(.6); animation-timing-function: steps(1, end); }
  44.17% { opacity: 1; transform: translate(12px, 16.5px) scale(0.6); animation-timing-function: linear; }
  48.33% { opacity: 1; transform: translate(12px, 19.6px) scale(1); animation-timing-function: linear; }
  51.25% { opacity: 1; transform: translate(12.6px, 21.4px) scale(1); animation-timing-function: linear; }
  54.17% { opacity: 1; transform: translate(14.4px, 22px) scale(1); animation-timing-function: linear; }
  57.92% { opacity: 1; transform: translate(17.5px, 22px) scale(1); animation-timing-function: linear; }
  62.08% { opacity: 1; transform: translate(20.6px, 22px) scale(0.9); animation-timing-function: linear; }
  65% { opacity: 1; transform: translate(21.4px, 22px) scale(0.2); animation-timing-function: steps(1, end); }
  65.08%, 100% { opacity: 0; transform: translate(21.4px, 22px) scale(.2); }
}
@keyframes la-iv-bag-gulp-c {
  0% { opacity: 0; transform: translate(12px, 16.5px) scale(.6); animation-timing-function: steps(1, end); }
  60.83% { opacity: 1; transform: translate(12px, 16.5px) scale(0.6); animation-timing-function: linear; }
  65% { opacity: 1; transform: translate(12px, 19.6px) scale(1); animation-timing-function: linear; }
  67.92% { opacity: 1; transform: translate(12.6px, 21.4px) scale(1); animation-timing-function: linear; }
  70.83% { opacity: 1; transform: translate(14.4px, 22px) scale(1); animation-timing-function: linear; }
  74.58% { opacity: 1; transform: translate(17.5px, 22px) scale(1); animation-timing-function: linear; }
  78.75% { opacity: 1; transform: translate(20.6px, 22px) scale(0.9); animation-timing-function: linear; }
  81.67% { opacity: 1; transform: translate(21.4px, 22px) scale(0.2); animation-timing-function: steps(1, end); }
  81.75%, 100% { opacity: 0; transform: translate(21.4px, 22px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-iv-bag .la-iv-bag__level, .la-iv-bag .la-iv-bag__fx-dose, .la-iv-bag .la-iv-bag__fx-air-a, .la-iv-bag .la-iv-bag__fx-air-b, .la-iv-bag .la-iv-bag__fx-air-c, .la-iv-bag .la-iv-bag__fx-gulp-a, .la-iv-bag .la-iv-bag__fx-gulp-b, .la-iv-bag .la-iv-bag__fx-gulp-c { animation: none !important; } }
`

export function IvBagIcon({ size = 24, animate, className, ...props }: IvBagIconProps) {
  const id = `la-iv-bag-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-iv-bag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-bag`}><path d="M9.293 3c.453 0 .887-.18 1.207-.5s.754-.5 1.207-.5h.586c.453 0 .887.18 1.207.5s.754.5 1.207.5H16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /></clipPath>
        <mask id={`${id}-air`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-iv-bag__fx-air-a" cx="9.5" cy="15.5" r="1.7" fill="#000" stroke="none" />
          <circle className="la-iv-bag__fx-air-b" cx="14" cy="15.5" r="1.8" fill="#000" stroke="none" />
          <circle className="la-iv-bag__fx-air-c" cx="11.5" cy="15.5" r="1.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M12 18v2a2 2 0 0 0 2 2h6" />
      <circle className="la-iv-bag__fx-gulp-a" r="2.2" fill="currentColor" stroke="none" />
      <circle className="la-iv-bag__fx-gulp-b" r="2.2" fill="currentColor" stroke="none" />
      <circle className="la-iv-bag__fx-gulp-c" r="2.2" fill="currentColor" stroke="none" />
      <g clipPath={`url(#${id}-bag)`}>
        <path className="la-iv-bag__level" d="M6 11c.72.5 1.44 1 3 1 3 0 3-2 6-2 1.56 0 2.28.5 3 1" />
        <g mask={`url(#${id}-air)`}>
          <path className="la-iv-bag__fx-dose" fill="currentColor" stroke="none" d="M6 11c.72.5 1.44 1 3 1 3 0 3-2 6-2 1.56 0 2.28.5 3 1V40H6z" />
        </g>
      </g>
      <path d="M9.293 3c.453 0 .887-.18 1.207-.5s.754-.5 1.207-.5h.586c.453 0 .887.18 1.207.5s.754.5 1.207.5H16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export default IvBagIcon
