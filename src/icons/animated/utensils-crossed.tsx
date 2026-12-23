import type { SVGProps } from 'react'

export interface UtensilsCrossedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Duel: fork and knife draw back like two swords and clash where they cross, twice, and at each blow sparks fly out of all
// four gaps between them, further the second time.
const css = `
.la-utensils-crossed .la-utensils-crossed__fx-spark-n, .la-utensils-crossed .la-utensils-crossed__fx-spark-e, .la-utensils-crossed .la-utensils-crossed__fx-spark-s, .la-utensils-crossed .la-utensils-crossed__fx-spark-w { opacity: 0; }
.la-utensils-crossed .la-utensils-crossed__fork, .la-utensils-crossed .la-utensils-crossed__knife { transform-box: view-box; transform-origin: 10.4px 13.2px; }
.la-utensils-crossed:hover .la-utensils-crossed__fork, .la-utensils-crossed.la-on .la-utensils-crossed__fork { animation: la-utensils-crossed-fork 1.1s both; }
.la-utensils-crossed:hover .la-utensils-crossed__knife, .la-utensils-crossed.la-on .la-utensils-crossed__knife { animation: la-utensils-crossed-knife 1.1s both; }
.la-utensils-crossed:hover .la-utensils-crossed__fx-spark-n, .la-utensils-crossed.la-on .la-utensils-crossed__fx-spark-n { animation: la-utensils-crossed-fx-spark-n 1.1s both; }
.la-utensils-crossed:hover .la-utensils-crossed__fx-spark-e, .la-utensils-crossed.la-on .la-utensils-crossed__fx-spark-e { animation: la-utensils-crossed-fx-spark-e 1.1s both; }
.la-utensils-crossed:hover .la-utensils-crossed__fx-spark-s, .la-utensils-crossed.la-on .la-utensils-crossed__fx-spark-s { animation: la-utensils-crossed-fx-spark-s 1.1s both; }
.la-utensils-crossed:hover .la-utensils-crossed__fx-spark-w, .la-utensils-crossed.la-on .la-utensils-crossed__fx-spark-w { animation: la-utensils-crossed-fx-spark-w 1.1s both; }
@keyframes la-utensils-crossed-fork {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: rotate(-13deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { transform: none; animation-timing-function: steps(1, end); }
  34% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52% { transform: rotate(-13deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-utensils-crossed-knife {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: rotate(13deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { transform: none; animation-timing-function: steps(1, end); }
  34% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52% { transform: rotate(13deg) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-utensils-crossed-fx-spark-n {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translate(0.24px, 1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38% { opacity: 0; transform: translate(-0.18px, -1.2px); animation-timing-function: steps(1, end); }
  59% { opacity: 1; transform: translate(0.24px, 1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(-0.15px, -1px); animation-timing-function: steps(1, end); }
  76% { opacity: 1; transform: translate(-0.15px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 0; transform: translate(-0.33px, -2.2px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-utensils-crossed-fx-spark-e {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translate(-1.6px, 0.08px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38% { opacity: 0; transform: translate(1.2px, -0.06px); animation-timing-function: steps(1, end); }
  59% { opacity: 1; transform: translate(-1.6px, 0.08px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(1px, -0.05px); animation-timing-function: steps(1, end); }
  76% { opacity: 1; transform: translate(1px, -0.05px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 0; transform: translate(2.2px, -0.11px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-utensils-crossed-fx-spark-s {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translate(-0.08px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38% { opacity: 0; transform: translate(0.06px, 1.2px); animation-timing-function: steps(1, end); }
  59% { opacity: 1; transform: translate(-0.08px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(0.05px, 1px); animation-timing-function: steps(1, end); }
  76% { opacity: 1; transform: translate(0.05px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 0; transform: translate(0.11px, 2.2px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-utensils-crossed-fx-spark-w {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translate(1.6px, -0.08px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38% { opacity: 0; transform: translate(-1.2px, 0.06px); animation-timing-function: steps(1, end); }
  59% { opacity: 1; transform: translate(1.6px, -0.08px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: translate(-1px, 0.05px); animation-timing-function: steps(1, end); }
  76% { opacity: 1; transform: translate(-1px, 0.05px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { opacity: 0; transform: translate(-2.2px, 0.11px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-utensils-crossed .la-utensils-crossed__fork, .la-utensils-crossed .la-utensils-crossed__knife, .la-utensils-crossed .la-utensils-crossed__fx-spark-n, .la-utensils-crossed .la-utensils-crossed__fx-spark-e, .la-utensils-crossed .la-utensils-crossed__fx-spark-s, .la-utensils-crossed .la-utensils-crossed__fx-spark-w { animation: none !important; } }
`

export function UtensilsCrossedIcon({ size = 24, animate, className, ...props }: UtensilsCrossedIconProps) {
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
      className={`la-utensils-crossed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-utensils-crossed__fork">
        <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
        <path d="m2.1 21.8 6.4-6.3" />
        <path d="m19 5-7 7" />
      </g>
      <path className="la-utensils-crossed__knife" d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0zm0 0 7 7" />
      <path className="la-utensils-crossed__fx-spark-n" d="M9.1 5.4 8.8 3.2" />
      <path className="la-utensils-crossed__fx-spark-e" d="m18.2 13.6 2.6-.1" />
      <path className="la-utensils-crossed__fx-spark-s" d="m12.1 19.3.1 2" />
      <path className="la-utensils-crossed__fx-spark-w" d="m4.4 14.8-2 .2" />
    </svg>
  )
}

export default UtensilsCrossedIcon
