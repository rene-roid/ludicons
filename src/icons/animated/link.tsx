import type { SVGProps } from 'react'

export interface LinkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hooked up and tested: the two links are pulled off their pin, then slammed together over a thicker one with a clank
// that throws sparks to both sides, and the chain takes two hard pulls and holds.
const css = `
.la-link { overflow: visible; }
.la-link .la-link__fx-clank { opacity: 0; }
.la-link:hover .la-link__up, .la-link.la-on .la-link__up { animation: la-link-up 1.2s both; }
.la-link:hover .la-link__low, .la-link.la-on .la-link__low { animation: la-link-low 1.2s both; }
.la-link:hover .la-link__bar, .la-link.la-on .la-link__bar { animation: la-link-bar 1.2s steps(1, end) both; }
.la-link:hover .la-link__bar-in, .la-link.la-on .la-link__bar-in { animation: la-link-bar-in 1.2s both; }
.la-link:hover .la-link__fx-clank, .la-link.la-on .la-link__fx-clank { animation: la-link-fx-clank 1.2s steps(1, end) both; }
.la-link:hover .la-link__fx-clank-a, .la-link.la-on .la-link__fx-clank-a { animation: la-link-fx-clank-a 1.2s both; }
.la-link:hover .la-link__fx-clank-b, .la-link.la-on .la-link__fx-clank-b { animation: la-link-fx-clank-b 1.2s both; }
@keyframes la-link-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { transform: translate(2.3px, -2.3px); animation-timing-function: steps(1, end); }
  19.17% { transform: translate(2.3px, -2.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: none; animation-timing-function: steps(1, end); }
  43.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17% { transform: translate(1.6px, -1.6px); animation-timing-function: steps(1, end); }
  58.33% { transform: translate(1.6px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.17% { transform: translate(0.3px, -0.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: translate(1.8px, -1.8px); animation-timing-function: steps(1, end); }
  80.83% { transform: translate(1.8px, -1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-link-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.83% { transform: translate(-2.3px, 2.3px); animation-timing-function: steps(1, end); }
  19.17% { transform: translate(-2.3px, 2.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.33% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: none; animation-timing-function: steps(1, end); }
  43.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17% { transform: translate(-1.6px, 1.6px); animation-timing-function: steps(1, end); }
  58.33% { transform: translate(-1.6px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.17% { transform: translate(-0.3px, 0.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { transform: translate(-1.8px, 1.8px); animation-timing-function: steps(1, end); }
  80.83% { transform: translate(-1.8px, 1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { transform: none; }
}
@keyframes la-link-bar {
  0% { opacity: 1; }
  5% { opacity: 0; }
  25%, 100% { opacity: 1; }
}
@keyframes la-link-bar-in {
  0% { d: path("M9 15L15 9"); stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5% { d: path("M10.8 13.2L13.2 10.8"); stroke-width: 2px; animation-timing-function: steps(1, end); }
  25% { d: path("M11 13L13 11"); stroke-width: 3.8px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.5% { d: path("M9 15L15 9"); stroke-width: 3.8px; animation-timing-function: steps(1, end); }
  43.33% { d: path("M9 15L15 9"); stroke-width: 3.8px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.17% { d: path("M7.6 16.4L16.4 7.6"); stroke-width: 3.4px; animation-timing-function: steps(1, end); }
  58.33% { d: path("M7.6 16.4L16.4 7.6"); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.17% { d: path("M8.8 15.2L15.2 8.8"); stroke-width: 3.8px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70% { d: path("M7.4 16.6L16.6 7.4"); stroke-width: 3.4px; animation-timing-function: steps(1, end); }
  80.83% { d: path("M7.4 16.6L16.6 7.4"); stroke-width: 3.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83%, 100% { d: path("M9 15L15 9"); stroke-width: 2px; }
}
@keyframes la-link-fx-clank {
  0% { opacity: 0; }
  28.33% { opacity: 1; }
  40.83%, 100% { opacity: 0; }
}
@keyframes la-link-fx-clank-a {
  0% { transform: none; animation-timing-function: steps(1, end); }
  28.33% { transform: translate(1.6px, 1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { transform: translate(-1px, -1px); }
}
@keyframes la-link-fx-clank-b {
  0% { transform: none; animation-timing-function: steps(1, end); }
  28.33% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { transform: translate(1px, 1px); }
}
@media (prefers-reduced-motion: reduce) { .la-link .la-link__up, .la-link .la-link__low, .la-link .la-link__bar, .la-link .la-link__bar-in, .la-link .la-link__fx-clank, .la-link .la-link__fx-clank-a, .la-link .la-link__fx-clank-b { animation: none !important; } }
`

export function LinkIcon({ size = 24, animate, className, ...props }: LinkIconProps) {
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
      className={`la-link${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-link__up">
        <path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />
      </g>
      <g className="la-link__low">
        <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />
      </g>
      <g className="la-link__bar">
        <path className="la-link__bar-in" d="m9 15 6-6" />
      </g>
      <g className="la-link__fx-clank">
        <path className="la-link__fx-clank-a" d="M6 6 3.6 3.6M7.6 3.8 7 2M3.8 7.6 2 7" />
        <path className="la-link__fx-clank-b" d="m18 18 2.4 2.4M16.4 20.2l.6 1.8M20.2 16.4l1.8.6" />
      </g>
    </svg>
  )
}

export default LinkIcon
