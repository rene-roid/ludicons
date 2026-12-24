import type { SVGProps } from 'react'

export interface FileQuestionMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Got it! The question mark curls on round until its hook is closed and its dot is the socket: it is a light bulb, which comes on,
// solid, with light all round it; then it goes out and there is the question again.
const css = `
.la-file-question-mark__fx-bulb, .la-file-question-mark__fx-ray { opacity: 0; }
.la-file-question-mark:hover .la-file-question-mark__hook, .la-file-question-mark.la-on .la-file-question-mark__hook { animation: la-file-question-mark-gone 1.2s both; }
.la-file-question-mark:hover .la-file-question-mark__dot, .la-file-question-mark.la-on .la-file-question-mark__dot { animation: la-file-question-mark-socket 1.2s both; }
.la-file-question-mark:hover .la-file-question-mark__fx-bulb, .la-file-question-mark.la-on .la-file-question-mark__fx-bulb { animation: la-file-question-mark-close 1.2s both, la-file-question-mark-ink 1.2s both; }
.la-file-question-mark:hover .la-file-question-mark__fx-ray, .la-file-question-mark.la-on .la-file-question-mark__fx-ray { animation: la-file-question-mark-ray 1.2s both; }
@keyframes la-file-question-mark-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4% { opacity: 0; animation-timing-function: steps(1, end); }
  96% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-question-mark-close {
  0%, 3.9% { opacity: 0; stroke-dasharray: .55 2; animation-timing-function: steps(1, end); }
  4% { opacity: 1; stroke-dasharray: .55 2; animation-timing-function: ease-in-out; }
  24%, 78% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: ease-in-out; }
  96% { opacity: 1; stroke-dasharray: .55 2; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; stroke-dasharray: .55 2; }
}
@keyframes la-file-question-mark-ink {
  0%, 30% { fill: transparent; animation-timing-function: steps(1, end); }
  30.1%, 74% { fill: currentColor; animation-timing-function: linear; }
  80%, 100% { fill: transparent; }
}
@keyframes la-file-question-mark-socket {
  0%, 6% { stroke-width: 2; transform: none; animation-timing-function: ease-in-out; }
  22%, 80% { stroke-width: 3.2; transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  96%, 100% { stroke-width: 2; transform: none; }
}
@keyframes la-file-question-mark-ray {
  0%, 30% { opacity: 0; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  30.1% { opacity: 1; stroke-dasharray: .3 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 66% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  76% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-file-question-mark .la-file-question-mark__hook, .la-file-question-mark .la-file-question-mark__dot, .la-file-question-mark .la-file-question-mark__fx-bulb, .la-file-question-mark .la-file-question-mark__fx-ray { animation: none !important; } }
`

export function FileQuestionMarkIcon({ size = 24, animate, className, ...props }: FileQuestionMarkIconProps) {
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
      className={`la-file-question-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path className="la-file-question-mark__hook" d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
      <path className="la-file-question-mark__fx-bulb" pathLength={1} d="M8.8 10.9C8.8 9 10.2 7.7 12 7.7C13.8 7.7 15.2 9 15.2 10.9C15.2 12.7 13.6 13.3 13.6 14.9H10.4C10.4 13.3 8.8 12.7 8.8 10.9z" />
      <path className="la-file-question-mark__dot" d="M12 17h.01" />
      <path className="la-file-question-mark__fx-ray" strokeWidth={1.8} pathLength={1} d="M12 4.9L12 4.7" />
      <path className="la-file-question-mark__fx-ray" strokeWidth={1.8} pathLength={1} d="M7.48 7.61L6.33 6.64" />
      <path className="la-file-question-mark__fx-ray" strokeWidth={1.8} pathLength={1} d="M16.52 7.61L17.67 6.64" />
    </svg>
  )
}

export default FileQuestionMarkIcon
