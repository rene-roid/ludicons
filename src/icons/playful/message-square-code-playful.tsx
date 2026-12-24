import { type SVGProps, useId } from 'react'

export interface MessageSquareCodePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// There is a bug in the code: the brackets shoot apart, out of the way, and there it is, a fat beetle scuttling up the middle of the
// bubble; then the brackets slam shut on it, so hard that sparks fly, one solid diamond, and open again on clean code.
// A clip on the bubble's own outline hides the brackets while they are outside.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-code-playful .la-message-square-code-playful__fx-solid { transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-code-playful .la-message-square-code-playful__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-code-playful .la-message-square-code-playful__fx-bug { opacity: 0; transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-code-playful .la-message-square-code-playful__fx-bug-legs-b, .la-message-square-code-playful .la-message-square-code-playful__fx-solid, .la-message-square-code-playful .la-message-square-code-playful__fx-sparks { opacity: 0; }
.la-message-square-code-playful:hover .la-message-square-code-playful__bubble, .la-message-square-code-playful.la-on .la-message-square-code-playful__bubble { animation: la-message-square-code-playful-bubble 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__jolt, .la-message-square-code-playful.la-on .la-message-square-code-playful__jolt { animation: la-message-square-code-playful-jolt 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__left, .la-message-square-code-playful.la-on .la-message-square-code-playful__left { animation: la-message-square-code-playful-left 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__right, .la-message-square-code-playful.la-on .la-message-square-code-playful__right { animation: la-message-square-code-playful-right 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__fx-bug, .la-message-square-code-playful.la-on .la-message-square-code-playful__fx-bug { animation: la-message-square-code-playful-bug 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__fx-bug-legs-a, .la-message-square-code-playful.la-on .la-message-square-code-playful__fx-bug-legs-a { animation: la-message-square-code-playful-bug-legs-a 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__fx-bug-legs-b, .la-message-square-code-playful.la-on .la-message-square-code-playful__fx-bug-legs-b { animation: la-message-square-code-playful-bug-legs-b 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__fx-solid, .la-message-square-code-playful.la-on .la-message-square-code-playful__fx-solid { animation: la-message-square-code-playful-solid 1.25s both; }
.la-message-square-code-playful:hover .la-message-square-code-playful__fx-sparks, .la-message-square-code-playful.la-on .la-message-square-code-playful__fx-sparks { animation: la-message-square-code-playful-sparks 1.25s both; }
@keyframes la-message-square-code-playful-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-square-code-playful-jolt {
  0%, 55.92% { transform: none; animation-timing-function: steps(1, end); }
  56% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68%, 100% { transform: none; }
}
@keyframes la-message-square-code-playful-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: translateX(0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4%, 48% { transform: translateX(-9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 70.4% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-message-square-code-playful-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: translateX(-0.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18.4%, 48% { transform: translateX(9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56%, 70.4% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.4%, 100% { transform: none; }
}
@keyframes la-message-square-code-playful-bug {
  0% { opacity: 0; transform: translateY(5px) scale(0.3); animation-timing-function: steps(1, end); }
  18% { opacity: 1; transform: translateY(5px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2% { opacity: 1; transform: translateY(0.8px) scale(0.94); animation-timing-function: steps(5, end); }
  51.2%, 55.92% { opacity: 1; transform: translateY(-0.8px) scale(0.94); animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 0; transform: translateY(-0.8px) scale(0.94); }
}
@keyframes la-message-square-code-playful-bug-legs-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  24% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  36% { opacity: 0; animation-timing-function: steps(1, end); }
  42% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 1; }
}
@keyframes la-message-square-code-playful-bug-legs-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24% { opacity: 1; animation-timing-function: steps(1, end); }
  30% { opacity: 0; animation-timing-function: steps(1, end); }
  36% { opacity: 1; animation-timing-function: steps(1, end); }
  42% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  54%, 100% { opacity: 0; }
}
@keyframes la-message-square-code-playful-solid {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: none; animation-timing-function: linear; }
  64% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  76% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  76.08%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-message-square-code-playful-sparks {
  0% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.4; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  76% { opacity: 1; stroke-dasharray: .6 3; stroke-dashoffset: -0.6; stroke-width: 0px; animation-timing-function: steps(1, end); }
  76.08%, 100% { opacity: 0; stroke-dasharray: .6 3; stroke-dashoffset: -0.6; stroke-width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-code-playful .la-message-square-code-playful__bubble, .la-message-square-code-playful .la-message-square-code-playful__jolt, .la-message-square-code-playful .la-message-square-code-playful__left, .la-message-square-code-playful .la-message-square-code-playful__right, .la-message-square-code-playful .la-message-square-code-playful__fx-bug, .la-message-square-code-playful .la-message-square-code-playful__fx-bug-legs-a, .la-message-square-code-playful .la-message-square-code-playful__fx-bug-legs-b, .la-message-square-code-playful .la-message-square-code-playful__fx-solid, .la-message-square-code-playful .la-message-square-code-playful__fx-sparks { animation: none !important; } }
`

export function MessageSquareCodePlayfulIcon({ size = 24, animate, className, ...props }: MessageSquareCodePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-message-square-code-playful-inside-${uid}`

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
      className={`la-message-square-code-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={insideId}>
          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        </clipPath>
      </defs>
      <g className="la-message-square-code-playful__jolt">
        <g className="la-message-square-code-playful__bubble">
          <g clipPath={`url(#${insideId})`}>
            <path className="la-message-square-code-playful__left" d="m10 8-3 3 3 3" />
            <path className="la-message-square-code-playful__right" d="m14 14 3-3-3-3" />
          </g>
          <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        </g>
        <g className="la-message-square-code-playful__fx-bug">
          <g transform="translate(12 11)" strokeWidth={1.5}>
            <path className="la-message-square-code-playful__fx-bug-shell" fill="currentColor" stroke="none" d="M-2.4-3.9a2.4 2.2 0 0 1 4.8 0zM-.5-2.9H-3a3.1 4.3 0 0 0 2.5 7.1zM.5-2.9H3a3.1 4.3 0 0 1-2.5 7.1z" />
            <path className="la-message-square-code-playful__fx-bug-legs-a" d="M-2.8-1.6-5-3.4M-3.2 1h-2.6M-2.6 3.2-4.6 5M2.8-1.6 5-2.4M3.2 1l2.6 1M2.6 3.2 4 5.4" />
            <path className="la-message-square-code-playful__fx-bug-legs-b" d="M-2.8-1.6-5-2.4M-3.2 1l-2.6 1M-2.6 3.2-4 5.4M2.8-1.6 5-3.4M3.2 1h2.6M2.6 3.2 4.6 5" />
          </g>
        </g>
        <path className="la-message-square-code-playful__fx-solid" fill="currentColor" stroke="none" d="m12 8-3 3 3 3 3-3z" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M12 5.8 12 3.8" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M15.68 7.32 17.44 5.56" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M17.2 11 20.4 11" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M15.68 14.68 17.44 16.44" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M12 16.2 12 18" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M8.32 14.68 6.56 16.44" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M6.8 11 3.6 11" />
        <path className="la-message-square-code-playful__fx-sparks" pathLength={1} d="M8.32 7.32 6.56 5.56" />
      </g>
    </svg>
  )
}

export default MessageSquareCodePlayfulIcon
