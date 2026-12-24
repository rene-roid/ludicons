import type { SVGProps } from 'react'

export interface LinkInterlockedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The linking rings trick: the links are pulled apart and shown to be two whole, separate rings; they are knocked
// together, clink, solid; and then one passes right through the other, and with a twinkle they are linked.
const css = `
.la-link-interlocked { overflow: visible; }
.la-link-interlocked .la-link-interlocked__fx-ring, .la-link-interlocked .la-link-interlocked__fx-clink, .la-link-interlocked .la-link-interlocked__fx-stars { opacity: 0; }
.la-link-interlocked .la-link-interlocked__fx-stars-in { transform-box: fill-box; transform-origin: center; }
.la-link-interlocked:hover .la-link-interlocked__up, .la-link-interlocked.la-on .la-link-interlocked__up { animation: la-link-interlocked-up 1.2s both; }
.la-link-interlocked:hover .la-link-interlocked__low, .la-link-interlocked.la-on .la-link-interlocked__low { animation: la-link-interlocked-low 1.2s both; }
.la-link-interlocked:hover .la-link-interlocked__open, .la-link-interlocked.la-on .la-link-interlocked__open { animation: la-link-interlocked-open 1.2s steps(1, end) both; }
.la-link-interlocked:hover .la-link-interlocked__fx-ring, .la-link-interlocked.la-on .la-link-interlocked__fx-ring { animation: la-link-interlocked-fx-ring 1.2s steps(1, end) both; }
.la-link-interlocked:hover .la-link-interlocked__fx-clink, .la-link-interlocked.la-on .la-link-interlocked__fx-clink { animation: la-link-interlocked-fx-clink 1.2s steps(1, end) both; }
.la-link-interlocked:hover .la-link-interlocked__fx-clink-a, .la-link-interlocked.la-on .la-link-interlocked__fx-clink-a { animation: la-link-interlocked-fx-clink-a 1.2s both; }
.la-link-interlocked:hover .la-link-interlocked__fx-clink-b, .la-link-interlocked.la-on .la-link-interlocked__fx-clink-b { animation: la-link-interlocked-fx-clink-b 1.2s both; }
.la-link-interlocked:hover .la-link-interlocked__fx-stars, .la-link-interlocked.la-on .la-link-interlocked__fx-stars { animation: la-link-interlocked-fx-stars 1.2s steps(1, end) both; }
.la-link-interlocked:hover .la-link-interlocked__fx-stars-in, .la-link-interlocked.la-on .la-link-interlocked__fx-stars-in { animation: la-link-interlocked-fx-stars-in 1.2s both; }
@keyframes la-link-interlocked-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translate(3.4px, -3.4px); animation-timing-function: steps(1, end); }
  25% { transform: translate(3.4px, -3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { transform: translate(2.15px, -2.15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { transform: translate(3.4px, -3.4px); animation-timing-function: steps(1, end); }
  50% { transform: translate(3.4px, -3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  58.33%, 100% { transform: none; }
}
@keyframes la-link-interlocked-low {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14.17% { transform: translate(-3.4px, 3.4px); animation-timing-function: steps(1, end); }
  25% { transform: translate(-3.4px, 3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { transform: translate(-2.15px, 2.15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67% { transform: translate(-3.4px, 3.4px); animation-timing-function: steps(1, end); }
  50% { transform: translate(-3.4px, 3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  58.33%, 100% { transform: none; }
}
@keyframes la-link-interlocked-open {
  0% { opacity: 1; }
  5% { opacity: 0; }
  88.33%, 100% { opacity: 1; }
}
@keyframes la-link-interlocked-fx-ring {
  0% { opacity: 0; }
  5% { opacity: 1; }
  88.33%, 100% { opacity: 0; }
}
@keyframes la-link-interlocked-fx-clink {
  0% { opacity: 0; }
  32.5% { opacity: 1; }
  43.33%, 100% { opacity: 0; }
}
@keyframes la-link-interlocked-fx-clink-a {
  0% { transform: none; animation-timing-function: steps(1, end); }
  32.5% { transform: translate(1.4px, 1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5%, 100% { transform: none; }
}
@keyframes la-link-interlocked-fx-clink-b {
  0% { transform: none; animation-timing-function: steps(1, end); }
  32.5% { transform: translate(-1.4px, -1.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5%, 100% { transform: none; }
}
@keyframes la-link-interlocked-fx-stars {
  0% { opacity: 0; }
  56.67% { opacity: 1; }
  84.17%, 100% { opacity: 0; }
}
@keyframes la-link-interlocked-fx-stars-in {
  0% { transform: scale(.2); animation-timing-function: steps(1, end); }
  56.67% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.5% { transform: none; animation-timing-function: steps(1, end); }
  75.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17%, 100% { transform: scale(.15); }
}
@media (prefers-reduced-motion: reduce) { .la-link-interlocked .la-link-interlocked__up, .la-link-interlocked .la-link-interlocked__low, .la-link-interlocked .la-link-interlocked__open, .la-link-interlocked .la-link-interlocked__fx-ring, .la-link-interlocked .la-link-interlocked__fx-clink, .la-link-interlocked .la-link-interlocked__fx-clink-a, .la-link-interlocked .la-link-interlocked__fx-clink-b, .la-link-interlocked .la-link-interlocked__fx-stars, .la-link-interlocked .la-link-interlocked__fx-stars-in { animation: none !important; } }
`

export function LinkInterlockedIcon({ size = 24, animate, className, ...props }: LinkInterlockedIconProps) {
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
      className={`la-link-interlocked${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-link-interlocked__up">
        <path className="la-link-interlocked__open" d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-.72.71" />
        <path className="la-link-interlocked__fx-ring" d="M17.54 13.54l2-2a5 5 0 0 0-7.07-7.07l-2 2a5 5 0 0 0 7.07 7.07z" />
      </g>
      <g className="la-link-interlocked__low">
        <path className="la-link-interlocked__open" d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l.71-.71" />
        <path className="la-link-interlocked__fx-ring" d="M6.46 10.46l-2 2a5 5 0 0 0 7.07 7.07l2-2a5 5 0 0 0-7.07-7.07z" />
      </g>
      <g className="la-link-interlocked__fx-clink">
        <path className="la-link-interlocked__fx-clink-a" d="M6.8 6.8 4.4 4.4M9.2 5.2 8.6 2.8M5.2 9.2 2.8 8.6" />
        <path className="la-link-interlocked__fx-clink-b" d="m17.2 17.2 2.4 2.4M14.8 18.8l.6 2.4M18.8 14.8l2.4.6" />
      </g>
      <g className="la-link-interlocked__fx-stars" fill="currentColor" stroke="none">
        <path className="la-link-interlocked__fx-stars-in" d="M4.6 0.4Q5.128 4.272 9 4.8Q5.128 5.328 4.6 9.2Q4.072 5.328 0.2 4.8Q4.072 4.272 4.6 0.4z" />
        <path className="la-link-interlocked__fx-stars-in" d="M19.4 14.8Q19.928 18.672 23.8 19.2Q19.928 19.728 19.4 23.6Q18.872 19.728 15 19.2Q18.872 18.672 19.4 14.8z" />
      </g>
    </svg>
  )
}

export default LinkInterlockedIcon
