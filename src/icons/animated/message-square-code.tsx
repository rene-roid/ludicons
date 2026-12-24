import type { SVGProps } from 'react'

export interface MessageSquareCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Code review: the brackets part and there is a bug in the code, scuttling up between them; they clap shut on it so hard that
// sparks fly, one solid diamond, and open again on clean code.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-code .la-message-square-code__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-code .la-message-square-code__fx-bug { opacity: 0; transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-code .la-message-square-code__fx-bug-b, .la-message-square-code .la-message-square-code__fx-solid, .la-message-square-code .la-message-square-code__fx-sparks { opacity: 0; }
.la-message-square-code:hover .la-message-square-code__bubble, .la-message-square-code.la-on .la-message-square-code__bubble { animation: la-message-square-code-bubble 1.2s both; }
.la-message-square-code:hover .la-message-square-code__jolt, .la-message-square-code.la-on .la-message-square-code__jolt { animation: la-message-square-code-jolt 1.2s both; }
.la-message-square-code:hover .la-message-square-code__left, .la-message-square-code.la-on .la-message-square-code__left { animation: la-message-square-code-left 1.2s both; }
.la-message-square-code:hover .la-message-square-code__right, .la-message-square-code.la-on .la-message-square-code__right { animation: la-message-square-code-right 1.2s both; }
.la-message-square-code:hover .la-message-square-code__fx-bug, .la-message-square-code.la-on .la-message-square-code__fx-bug { animation: la-message-square-code-bug 1.2s both; }
.la-message-square-code:hover .la-message-square-code__fx-bug-a, .la-message-square-code.la-on .la-message-square-code__fx-bug-a { animation: la-message-square-code-bug-a 1.2s both; }
.la-message-square-code:hover .la-message-square-code__fx-bug-b, .la-message-square-code.la-on .la-message-square-code__fx-bug-b { animation: la-message-square-code-bug-b 1.2s both; }
.la-message-square-code:hover .la-message-square-code__fx-solid, .la-message-square-code.la-on .la-message-square-code__fx-solid { animation: la-message-square-code-solid 1.2s both; }
.la-message-square-code:hover .la-message-square-code__fx-sparks, .la-message-square-code.la-on .la-message-square-code__fx-sparks { animation: la-message-square-code-sparks 1.2s both; }
@keyframes la-message-square-code-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-message-square-code-jolt {
  0%, 56.58% { transform: none; animation-timing-function: steps(1, end); }
  56.67% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.17%, 100% { transform: none; }
}
@keyframes la-message-square-code-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: translateX(0.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 50.83% { transform: translateX(-2.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 70% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17%, 100% { transform: none; }
}
@keyframes la-message-square-code-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.5% { transform: translateX(-0.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 50.83% { transform: translateX(2.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67%, 70% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.17%, 100% { transform: none; }
}
@keyframes la-message-square-code-bug {
  0% { opacity: 0; transform: translateY(4px) scale(.4); animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; transform: translateY(3px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { opacity: 1; transform: translateY(1.8px) scale(.88); animation-timing-function: steps(4, end); }
  50%, 56.58% { opacity: 1; transform: translateY(-.8px) scale(.88); animation-timing-function: steps(1, end); }
  56.67%, 100% { opacity: 0; transform: translateY(-.8px) scale(.88); }
}
@keyframes la-message-square-code-bug-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  25% { opacity: 0; animation-timing-function: steps(1, end); }
  31.25% { opacity: 1; animation-timing-function: steps(1, end); }
  37.5% { opacity: 0; animation-timing-function: steps(1, end); }
  43.75% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  56.67%, 100% { opacity: 1; }
}
@keyframes la-message-square-code-bug-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  31.25% { opacity: 0; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; animation-timing-function: steps(1, end); }
  43.75% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  56.67%, 100% { opacity: 0; }
}
@keyframes la-message-square-code-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; animation-timing-function: steps(1, end); }
  70%, 100% { opacity: 0; }
}
@keyframes la-message-square-code-sparks {
  0% { opacity: 0; stroke-dasharray: 0.6 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; stroke-dasharray: 0.6 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { opacity: 1; stroke-dasharray: 0.6 3; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.33% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  73.42%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-code .la-message-square-code__bubble, .la-message-square-code .la-message-square-code__jolt, .la-message-square-code .la-message-square-code__left, .la-message-square-code .la-message-square-code__right, .la-message-square-code .la-message-square-code__fx-bug, .la-message-square-code .la-message-square-code__fx-bug-a, .la-message-square-code .la-message-square-code__fx-bug-b, .la-message-square-code .la-message-square-code__fx-solid, .la-message-square-code .la-message-square-code__fx-sparks { animation: none !important; } }
`

export function MessageSquareCodeIcon({ size = 24, animate, className, ...props }: MessageSquareCodeIconProps) {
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
      className={`la-message-square-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-square-code__jolt">
        <g className="la-message-square-code__bubble">
          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          <path className="la-message-square-code__left" d="m10 8-3 3 3 3" />
          <path className="la-message-square-code__right" d="m14 14 3-3-3-3" />
        </g>
        <g className="la-message-square-code__fx-bug" strokeWidth={1.2}>
          <path className="la-message-square-code__fx-bug-body" fill="currentColor" stroke="none" d="M12 8.6a2.3 2.3 0 0 1 2.3 2.3v1.8a2.3 2.3 0 0 1-4.6 0v-1.8A2.3 2.3 0 0 1 12 8.6zM10.5 7.8a1.5 1.7 0 0 1 3 0z" />
          <path className="la-message-square-code__fx-bug-a" d="M10 9.8 8.9 7.9M10 11.5 8 10.9M10 13.4 9.3 15.4M14 9.8l1.5-1.2M14 11.5l2 .7M14 13.4l1.3 1.3" />
          <path className="la-message-square-code__fx-bug-b" d="M10 9.8 8.5 8.6M10 11.5l-2 .7M10 13.4l-1.3 1.3M14 9.8l1.1-1.9M14 11.5l2-.6M14 13.4l.7 2" />
        </g>
        <path className="la-message-square-code__fx-solid" fill="currentColor" d="m12 8-3 3 3 3 3-3z" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M12 6 12 4" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M15.54 7.46 17.3 5.7" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M17 11 20.3 11" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M15.54 14.54 17.3 16.3" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M12 16 12 17.8" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M8.46 14.54 6.7 16.3" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M7 11 3.7 11" />
        <path className="la-message-square-code__fx-sparks" pathLength={1} d="M8.46 7.46 6.7 5.7" />
      </g>
    </svg>
  )
}

export default MessageSquareCodeIcon
