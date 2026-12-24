import type { SVGProps } from 'react'

export interface MenuPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It really is a hamburger: the lines swell into a bun with a wavy leaf of lettuce between the halves, the top is
// pressed down and its seeds pop out, and then it all flattens back into three plain lines.
const css = `
.la-menu-playful .la-menu-playful__fx-seeds { opacity: 0; }
.la-menu-playful .la-menu-playful__fx-burger { opacity: 0; }
.la-menu-playful .la-menu-playful__fx-burger-bottom0, .la-menu-playful .la-menu-playful__fx-burger-bottom1, .la-menu-playful .la-menu-playful__fx-burger-bottom2, .la-menu-playful .la-menu-playful__fx-burger-bottom3, .la-menu-playful .la-menu-playful__fx-burger-bottom4 { opacity: 0; }
.la-menu-playful .la-menu-playful__fx-burger-top0, .la-menu-playful .la-menu-playful__fx-burger-top1, .la-menu-playful .la-menu-playful__fx-burger-top2, .la-menu-playful .la-menu-playful__fx-burger-top3, .la-menu-playful .la-menu-playful__fx-burger-top4, .la-menu-playful .la-menu-playful__fx-burger-top5, .la-menu-playful .la-menu-playful__fx-burger-top6, .la-menu-playful .la-menu-playful__fx-burger-top7, .la-menu-playful .la-menu-playful__fx-burger-top8 { opacity: 0; }
.la-menu-playful:hover .la-menu-playful__fx-burger, .la-menu-playful.la-on .la-menu-playful__fx-burger { animation: la-menu-playful-burger-show 1.2s both; }
.la-menu-playful:hover .la-menu-playful__lines, .la-menu-playful.la-on .la-menu-playful__lines { animation: la-menu-playful-lines-hide 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-seeds, .la-menu-playful.la-on .la-menu-playful__fx-seeds { animation: la-menu-playful-seeds 1.2s both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top0, .la-menu-playful.la-on .la-menu-playful__fx-burger-top0 { animation: la-menu-playful-burger-top0 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top1, .la-menu-playful.la-on .la-menu-playful__fx-burger-top1 { animation: la-menu-playful-burger-top1 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top2, .la-menu-playful.la-on .la-menu-playful__fx-burger-top2 { animation: la-menu-playful-burger-top2 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top3, .la-menu-playful.la-on .la-menu-playful__fx-burger-top3 { animation: la-menu-playful-burger-top3 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top4, .la-menu-playful.la-on .la-menu-playful__fx-burger-top4 { animation: la-menu-playful-burger-top4 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top5, .la-menu-playful.la-on .la-menu-playful__fx-burger-top5 { animation: la-menu-playful-burger-top5 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top6, .la-menu-playful.la-on .la-menu-playful__fx-burger-top6 { animation: la-menu-playful-burger-top6 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top7, .la-menu-playful.la-on .la-menu-playful__fx-burger-top7 { animation: la-menu-playful-burger-top7 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-top8, .la-menu-playful.la-on .la-menu-playful__fx-burger-top8 { animation: la-menu-playful-burger-top8 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-bottom0, .la-menu-playful.la-on .la-menu-playful__fx-burger-bottom0 { animation: la-menu-playful-burger-bottom0 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-bottom1, .la-menu-playful.la-on .la-menu-playful__fx-burger-bottom1 { animation: la-menu-playful-burger-bottom1 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-bottom2, .la-menu-playful.la-on .la-menu-playful__fx-burger-bottom2 { animation: la-menu-playful-burger-bottom2 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-bottom3, .la-menu-playful.la-on .la-menu-playful__fx-burger-bottom3 { animation: la-menu-playful-burger-bottom3 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-bottom4, .la-menu-playful.la-on .la-menu-playful__fx-burger-bottom4 { animation: la-menu-playful-burger-bottom4 1.2s steps(1, end) both; }
.la-menu-playful:hover .la-menu-playful__fx-burger-press, .la-menu-playful.la-on .la-menu-playful__fx-burger-press { animation: la-menu-playful-press 1.2s both; }
@keyframes la-menu-playful-burger-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.83% { opacity: 1; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 0; }
}
@keyframes la-menu-playful-lines-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.83% { opacity: 0; animation-timing-function: steps(1, end); }
  90.83%, 100% { opacity: 1; }
}
@keyframes la-menu-playful-seeds {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  42.5% { opacity: 1; animation-timing-function: steps(1, end); }
  72.5%, 100% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top0 {
  0% { opacity: 1; }
  2.48% { opacity: 0; }
  84.12% { opacity: 1; }
  90.83% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top1 {
  0% { opacity: 0; }
  2.48% { opacity: 1; }
  4.02% { opacity: 0; }
  80.72% { opacity: 1; }
  84.12% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top2 {
  0% { opacity: 0; }
  4.02% { opacity: 1; }
  5.12% { opacity: 0; }
  78.78% { opacity: 1; }
  80.72% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top3 {
  0% { opacity: 0; }
  5.12% { opacity: 1; }
  6.2% { opacity: 0; }
  77.4% { opacity: 1; }
  78.78% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top4 {
  0% { opacity: 0; }
  6.2% { opacity: 1; }
  7.42% { opacity: 0; }
  76.32% { opacity: 1; }
  77.4% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top5 {
  0% { opacity: 0; }
  7.42% { opacity: 1; }
  8.98% { opacity: 0; }
  75.36% { opacity: 1; }
  76.32% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top6 {
  0% { opacity: 0; }
  8.98% { opacity: 1; }
  11.16% { opacity: 0; }
  74.38% { opacity: 1; }
  75.36% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top7 {
  0% { opacity: 0; }
  11.16% { opacity: 1; }
  15.02% { opacity: 0; }
  73.02% { opacity: 1; }
  74.38% { opacity: 0; }
}
@keyframes la-menu-playful-burger-top8 {
  0% { opacity: 0; }
  15.02% { opacity: 1; }
  73.02% { opacity: 0; }
}
@keyframes la-menu-playful-burger-bottom0 {
  0% { opacity: 1; }
  3.36% { opacity: 0; }
  82.1% { opacity: 1; }
  90.83% { opacity: 0; }
}
@keyframes la-menu-playful-burger-bottom1 {
  0% { opacity: 0; }
  3.36% { opacity: 1; }
  5.64% { opacity: 0; }
  78.04% { opacity: 1; }
  82.1% { opacity: 0; }
}
@keyframes la-menu-playful-burger-bottom2 {
  0% { opacity: 0; }
  5.64% { opacity: 1; }
  8.14% { opacity: 0; }
  75.82% { opacity: 1; }
  78.04% { opacity: 0; }
}
@keyframes la-menu-playful-burger-bottom3 {
  0% { opacity: 0; }
  8.14% { opacity: 1; }
  12.74% { opacity: 0; }
  73.8% { opacity: 1; }
  75.82% { opacity: 0; }
}
@keyframes la-menu-playful-burger-bottom4 {
  0% { opacity: 0; }
  12.74% { opacity: 1; }
  73.8% { opacity: 0; }
}
@keyframes la-menu-playful-press {
  0%, 35.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41.67%, 70.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-menu-playful .la-menu-playful__fx-burger, .la-menu-playful .la-menu-playful__lines, .la-menu-playful .la-menu-playful__fx-seeds, .la-menu-playful .la-menu-playful__fx-burger-top0, .la-menu-playful .la-menu-playful__fx-burger-top1, .la-menu-playful .la-menu-playful__fx-burger-top2, .la-menu-playful .la-menu-playful__fx-burger-top3, .la-menu-playful .la-menu-playful__fx-burger-top4, .la-menu-playful .la-menu-playful__fx-burger-top5, .la-menu-playful .la-menu-playful__fx-burger-top6, .la-menu-playful .la-menu-playful__fx-burger-top7, .la-menu-playful .la-menu-playful__fx-burger-top8, .la-menu-playful .la-menu-playful__fx-burger-bottom0, .la-menu-playful .la-menu-playful__fx-burger-bottom1, .la-menu-playful .la-menu-playful__fx-burger-bottom2, .la-menu-playful .la-menu-playful__fx-burger-bottom3, .la-menu-playful .la-menu-playful__fx-burger-bottom4, .la-menu-playful .la-menu-playful__fx-burger-press { animation: none !important; } }
`

export function MenuPlayfulIcon({ size = 24, animate, className, ...props }: MenuPlayfulIconProps) {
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
      className={`la-menu-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-menu-playful__lines">
        <path d="M4 5h16" />
        <path d="M4 12h16" />
        <path d="M4 19h16" />
      </g>
      <g className="la-menu-playful__fx-burger">
        <g className="la-menu-playful__fx-burger-press">
          <path className="la-menu-playful__fx-burger-top0" d="M4 5C4 5 7.6 5 12 5C16.4 5 20 5 20 5ZM4 12C4.9 12 5.1 12 6 12C6.9 12 7.1 12 8 12C8.9 12 9.1 12 10 12C10.9 12 11.1 12 12 12C12.9 12 13.1 12 14 12C14.9 12 15.1 12 16 12C16.9 12 17.1 12 18 12C18.9 12 19.1 12 20 12" />
          <path className="la-menu-playful__fx-burger-top1" d="M3.88 5.38C3.88 4.75 7.53 4.56 12 4.56C16.47 4.56 20.13 4.75 20.13 5.38ZM3.88 11.88C4.79 11.88 4.99 12.13 5.91 12.13C6.82 12.13 7.02 11.88 7.94 11.88C8.85 11.88 9.05 12.13 9.97 12.13C10.88 12.13 11.09 11.88 12 11.88C12.91 11.88 13.12 12.13 14.03 12.13C14.95 12.13 15.15 11.88 16.06 11.88C16.98 11.88 17.18 12.13 18.09 12.13C19.01 12.13 19.21 11.88 20.13 11.88" />
          <path className="la-menu-playful__fx-burger-top2" d="M3.75 5.75C3.75 4.5 7.46 4.13 12 4.13C16.54 4.13 20.25 4.5 20.25 5.75ZM3.75 11.75C4.68 11.75 4.88 12.25 5.81 12.25C6.74 12.25 6.95 11.75 7.88 11.75C8.8 11.75 9.01 12.25 9.94 12.25C10.87 12.25 11.07 11.75 12 11.75C12.93 11.75 13.13 12.25 14.06 12.25C14.99 12.25 15.2 11.75 16.13 11.75C17.05 11.75 17.26 12.25 18.19 12.25C19.11 12.25 19.32 11.75 20.25 11.75" />
          <path className="la-menu-playful__fx-burger-top3" d="M3.63 6.13C3.63 4.25 7.39 3.69 12 3.69C16.61 3.69 20.38 4.25 20.38 6.13ZM3.63 11.63C4.57 11.63 4.78 12.38 5.72 12.38C6.66 12.38 6.87 11.63 7.81 11.63C8.75 11.63 8.96 12.38 9.91 12.38C10.85 12.38 11.06 11.63 12 11.63C12.94 11.63 13.15 12.38 14.09 12.38C15.04 12.38 15.25 11.63 16.19 11.63C17.13 11.63 17.34 12.38 18.28 12.38C19.22 12.38 19.43 11.63 20.38 11.63" />
          <path className="la-menu-playful__fx-burger-top4" d="M3.5 6.5C3.5 4 7.32 3.25 12 3.25C16.67 3.25 20.5 4 20.5 6.5ZM3.5 11.5C4.46 11.5 4.67 12.5 5.63 12.5C6.58 12.5 6.79 11.5 7.75 11.5C8.71 11.5 8.92 12.5 9.88 12.5C10.83 12.5 11.04 11.5 12 11.5C12.96 11.5 13.17 12.5 14.13 12.5C15.08 12.5 15.29 11.5 16.25 11.5C17.2 11.5 17.42 12.5 18.38 12.5C19.33 12.5 19.55 11.5 20.5 11.5" />
          <path className="la-menu-playful__fx-burger-top5" d="M3.38 6.88C3.38 3.75 7.26 2.81 12 2.81C16.74 2.81 20.63 3.75 20.63 6.88ZM3.38 11.38C4.34 11.38 4.56 12.63 5.53 12.63C6.5 12.63 6.72 11.38 7.69 11.38C8.66 11.38 8.88 12.63 9.84 12.63C10.81 12.63 11.03 11.38 12 11.38C12.97 11.38 13.19 12.63 14.16 12.63C15.13 12.63 15.34 11.38 16.31 11.38C17.28 11.38 17.5 12.63 18.47 12.63C19.44 12.63 19.66 11.38 20.63 11.38" />
          <path className="la-menu-playful__fx-burger-top6" d="M3.25 7.25C3.25 3.5 7.19 2.38 12 2.38C16.81 2.38 20.75 3.5 20.75 7.25ZM3.25 11.25C4.23 11.25 4.46 12.75 5.44 12.75C6.42 12.75 6.64 11.25 7.63 11.25C8.61 11.25 8.83 12.75 9.81 12.75C10.79 12.75 11.02 11.25 12 11.25C12.98 11.25 13.21 12.75 14.19 12.75C15.17 12.75 15.39 11.25 16.38 11.25C17.36 11.25 17.58 12.75 18.56 12.75C19.55 12.75 19.77 11.25 20.75 11.25" />
          <path className="la-menu-playful__fx-burger-top7" d="M3.13 7.63C3.13 3.25 7.12 1.94 12 1.94C16.88 1.94 20.88 3.25 20.88 7.63ZM3.13 11.13C4.12 11.13 4.35 12.88 5.34 12.88C6.34 12.88 6.57 11.13 7.56 11.13C8.56 11.13 8.79 12.88 9.78 12.88C10.78 12.88 11 11.13 12 11.13C13 11.13 13.22 12.88 14.22 12.88C15.21 12.88 15.44 11.13 16.44 11.13C17.43 11.13 17.66 12.88 18.66 12.88C19.65 12.88 19.88 11.13 20.88 11.13" />
          <path className="la-menu-playful__fx-burger-top8" d="M3 8C3 3 7.05 1.5 12 1.5C16.95 1.5 21 3 21 8ZM3 11C4.01 11 4.24 13 5.25 13C6.26 13 6.49 11 7.5 11C8.51 11 8.74 13 9.75 13C10.76 13 10.99 11 12 11C13.01 11 13.24 13 14.25 13C15.26 13 15.49 11 16.5 11C17.51 11 17.74 13 18.75 13C19.76 13 19.99 11 21 11" />
        </g>
        <path className="la-menu-playful__fx-burger-bottom0" d="M4 19C4 19 5.6 19 7.2 19L16.8 19C18.4 19 20 19 20 19Z" />
        <path className="la-menu-playful__fx-burger-bottom1" d="M3.75 19C3.75 19.45 5.4 19.5 7.05 19.5L16.95 19.5C18.6 19.5 20.25 19.45 20.25 19Z" />
        <path className="la-menu-playful__fx-burger-bottom2" d="M3.5 19C3.5 19.9 5.2 20 6.9 20L17.1 20C18.8 20 20.5 19.9 20.5 19Z" />
        <path className="la-menu-playful__fx-burger-bottom3" d="M3.25 19C3.25 20.35 5 20.5 6.75 20.5L17.25 20.5C19 20.5 20.75 20.35 20.75 19Z" />
        <path className="la-menu-playful__fx-burger-bottom4" d="M3 19C3 20.8 4.8 21 6.6 21L17.4 21C19.2 21 21 20.8 21 19Z" />
        <path className="la-menu-playful__fx-seeds" strokeWidth={1.6} d="M8.4 6.6h.01M12 5.4h.01M15.6 6.6h.01" />
      </g>
    </svg>
  )
}

export default MenuPlayfulIcon
