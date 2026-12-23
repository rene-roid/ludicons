import type { SVGProps } from 'react'

export interface HandleBottomRightIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Resize me: we pull back to see the little text box this grip belongs to, the resize cursor takes hold of the corner and drags it
// out, and the text that did not fit runs on line by line into the new room; then we close in on the grip again.
const css = `
.la-handle-bottom-right { overflow: visible; }
.la-handle-bottom-right .la-handle-bottom-right__grip { transform-box: view-box; transform-origin: 21px 21px; }
.la-handle-bottom-right .la-handle-bottom-right__fx-box, .la-handle-bottom-right .la-handle-bottom-right__fx-cursor, .la-handle-bottom-right .la-handle-bottom-right__fx-line-a, .la-handle-bottom-right .la-handle-bottom-right__fx-line-b, .la-handle-bottom-right .la-handle-bottom-right__fx-line-c { opacity: 0; }
.la-handle-bottom-right:hover .la-handle-bottom-right__grip, .la-handle-bottom-right.la-on .la-handle-bottom-right__grip { animation: la-handle-bottom-right-grip 1.3s both; }
.la-handle-bottom-right:hover .la-handle-bottom-right__fx-box, .la-handle-bottom-right.la-on .la-handle-bottom-right__fx-box { animation: la-handle-bottom-right-fx-box 1.3s both; }
.la-handle-bottom-right:hover .la-handle-bottom-right__fx-cursor, .la-handle-bottom-right.la-on .la-handle-bottom-right__fx-cursor { animation: la-handle-bottom-right-fx-cursor 1.3s both; }
.la-handle-bottom-right:hover .la-handle-bottom-right__fx-line-a, .la-handle-bottom-right.la-on .la-handle-bottom-right__fx-line-a { animation: la-handle-bottom-right-fx-line-a 1.3s both; }
.la-handle-bottom-right:hover .la-handle-bottom-right__fx-line-b, .la-handle-bottom-right.la-on .la-handle-bottom-right__fx-line-b { animation: la-handle-bottom-right-fx-line-b 1.3s both; }
.la-handle-bottom-right:hover .la-handle-bottom-right__fx-line-c, .la-handle-bottom-right.la-on .la-handle-bottom-right__fx-line-c { animation: la-handle-bottom-right-fx-line-c 1.3s both; }
@keyframes la-handle-bottom-right-grip {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.15% { transform: translate(-10.5px, -10.5px) scale(.5); stroke-width: 3.2; animation-timing-function: linear; }
  27.69% { transform: translate(-10.5px, -10.5px) scale(.5); stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.85% { transform: translate(-3px, -3px) scale(.5); stroke-width: 3.2; animation-timing-function: linear; }
  77.69% { transform: translate(-3px, -3px) scale(.5); stroke-width: 3.2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.08% { transform: none; stroke-width: 2; }
  100% { transform: none; stroke-width: 2; }
}
@keyframes la-handle-bottom-right-fx-box {
  0% { opacity: 0; width: 24px; height: 24px; animation-timing-function: steps(1, end); }
  5.38% { opacity: 1; width: 19px; height: 19px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.15% { opacity: 1; width: 11.5px; height: 11.5px; animation-timing-function: linear; }
  27.69% { opacity: 1; width: 11.5px; height: 11.5px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.85% { opacity: 1; width: 19px; height: 19px; animation-timing-function: linear; }
  80% { opacity: 1; width: 19px; height: 19px; animation-timing-function: steps(1, end); }
  80.77% { opacity: 0; width: 19px; height: 19px; }
  100% { opacity: 0; width: 19px; height: 19px; }
}
@keyframes la-handle-bottom-right-fx-cursor {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  16.15% { opacity: 1; transform: translate(3px, 3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.85% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  27.69% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.85% { opacity: 1; transform: translate(7.5px, 7.5px); animation-timing-function: linear; }
  66.15% { opacity: 1; transform: translate(7.5px, 7.5px); animation-timing-function: steps(1, end); }
  66.92% { opacity: 0; transform: translate(7.5px, 7.5px); }
  100% { opacity: 0; transform: translate(7.5px, 7.5px); }
}
@keyframes la-handle-bottom-right-fx-line-a {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  36.15% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.23% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  80% { opacity: 0; stroke-dasharray: 1.05 2; }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-handle-bottom-right-fx-line-b {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  47.69% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.69% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  80% { opacity: 0; stroke-dasharray: 1.05 2; }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-handle-bottom-right-fx-line-c {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  56.92% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.08% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  80% { opacity: 0; stroke-dasharray: 1.05 2; }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-handle-bottom-right .la-handle-bottom-right__grip, .la-handle-bottom-right .la-handle-bottom-right__fx-box, .la-handle-bottom-right .la-handle-bottom-right__fx-cursor, .la-handle-bottom-right .la-handle-bottom-right__fx-line-a, .la-handle-bottom-right .la-handle-bottom-right__fx-line-b, .la-handle-bottom-right .la-handle-bottom-right__fx-line-c { animation: none !important; } }
`

export function HandleBottomRightIcon({ size = 24, animate, className, ...props }: HandleBottomRightIconProps) {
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
      className={`la-handle-bottom-right${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-handle-bottom-right__fx-box" x="2" y="2" width="19" height="19" rx="2" />
      <path className="la-handle-bottom-right__fx-line-a" pathLength={1} d="M6 6.5h11" />
      <path className="la-handle-bottom-right__fx-line-b" pathLength={1} d="M6 10.5h6" />
      <path className="la-handle-bottom-right__fx-line-c" pathLength={1} d="M6 14.5h2.5" />
      <path className="la-handle-bottom-right__fx-cursor" d="M16 16l5.5 5.5M16 19v-3h3M21.5 18.5v3h-3" />
      <g className="la-handle-bottom-right__grip">
        <path d="M21 8 8 21" />
        <path d="m21 15-6 6" />
      </g>
    </svg>
  )
}

export default HandleBottomRightIcon
