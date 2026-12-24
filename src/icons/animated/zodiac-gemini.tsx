import { type SVGProps } from 'react'

export interface ZodiacGeminiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The twins: the two posts of the sign turn into two identical kids, who jump up together, give each other a high
// five that sparks, and stand still as posts again.
const css = `
.la-zodiac-gemini .la-zodiac-gemini__fx-twins { opacity: 0; transform-box: view-box; transform-origin: 12px 18.5px; }
.la-zodiac-gemini .la-zodiac-gemini__fx-up { opacity: 0; }
.la-zodiac-gemini .la-zodiac-gemini__fx-spark { opacity: 0; transform-box: view-box; transform-origin: 12px 5px; }
.la-zodiac-gemini:hover .la-zodiac-gemini__top, .la-zodiac-gemini.la-on .la-zodiac-gemini__top { animation: la-zodiac-gemini-top 1.2s both, la-zodiac-gemini-hide-top 1.2s steps(1, end) both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__posts, .la-zodiac-gemini.la-on .la-zodiac-gemini__posts { animation: la-zodiac-gemini-hide-posts 1.2s steps(1, end) both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-twins, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-twins { animation: la-zodiac-gemini-twins 1.2s both, la-zodiac-gemini-show-twins 1.2s steps(1, end) both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-up, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-up { animation: la-zodiac-gemini-show-up 1.2s steps(1, end) both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__fx-spark, .la-zodiac-gemini.la-on .la-zodiac-gemini__fx-spark { animation: la-zodiac-gemini-spark 1.2s both, la-zodiac-gemini-show-spark 1.2s steps(1, end) both; }
@keyframes la-zodiac-gemini-top {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.17% { stroke-dasharray: .05 2; stroke-dashoffset: -.475; animation-timing-function: steps(1, end); }
  9.25% { stroke-dasharray: .05 2; stroke-dashoffset: -.475; animation-timing-function: steps(1, end); }
  84.17% { stroke-dasharray: .4 2; stroke-dashoffset: -.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  94.17%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-zodiac-gemini-hide-top {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  84.17% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-gemini-hide-posts {
  0% { opacity: 1; }
  9.17% { opacity: 0; }
  84.17% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zodiac-gemini-twins {
  0%, 9.17% { transform: scaleY(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17% { transform: none; }
  31.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.33% { transform: translateY(.4px) scaleY(.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 58.33% { transform: translateY(-2.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.33% { transform: none; }
  75% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17%, 100% { transform: scaleY(.85); }
}
@keyframes la-zodiac-gemini-show-twins {
  0% { opacity: 0; }
  9.17% { opacity: 1; }
  84.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-gemini-show-up {
  0% { opacity: 0; }
  43.33% { opacity: 1; }
  65.83% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zodiac-gemini-spark {
  0%, 49.17% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67%, 100% { transform: none; }
}
@keyframes la-zodiac-gemini-show-spark {
  0% { opacity: 0; }
  49.17% { opacity: 1; }
  65.83% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-gemini .la-zodiac-gemini__top, .la-zodiac-gemini .la-zodiac-gemini__posts, .la-zodiac-gemini .la-zodiac-gemini__fx-twins, .la-zodiac-gemini .la-zodiac-gemini__fx-up, .la-zodiac-gemini .la-zodiac-gemini__fx-spark { animation: none !important; } }
`

export function ZodiacGeminiIcon({ size = 24, animate, className, ...props }: ZodiacGeminiIconProps) {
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
      className={`la-zodiac-gemini${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-gemini__posts">
        <path d="M16 4.525v14.948" />
        <path d="M8 4.525v14.948" />
      </g>
      <path className="la-zodiac-gemini__top" pathLength={1} d="M20 3A17 17 0 0 1 4 3" />
      <path d="M4 21a17 17 0 0 1 16 0" />
      <g className="la-zodiac-gemini__fx-twins">
        <path className="la-zodiac-gemini__fx-twins-art" fill="currentColor" stroke="none" d="M4.4 8.7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM4.1 18.3v-4.2a2.5 2.5 0 0 1 5 0v4.2h-2v-2.4h-1v2.4zM15.2 8.7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM14.899999999999999 18.3v-4.2a2.5 2.5 0 0 1 5 0v4.2h-2v-2.4h-1v2.4z" />
        <path className="la-zodiac-gemini__fx-up" d="M8.4 13.4 11.6 8.6M15.6 13.4 12.4 8.6" />
      </g>
      <path className="la-zodiac-gemini__fx-spark" d="M12 2.6V1.4M8.6 3.6 7.6 2.4M15.4 3.6l1-1.2" />
    </svg>
  )
}

export default ZodiacGeminiIcon
