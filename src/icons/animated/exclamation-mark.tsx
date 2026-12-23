import { type SVGProps } from 'react'

export interface ExclamationMarkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shouted out loud: the stem draws down towards its dot like a breath taken in, then shoots up to full height in heavy bold type
// while noise lines burst out on both sides, and it calms down to its normal weight.
const css = `
.la-exclamation-mark__fx-ray { opacity: 0; }
.la-exclamation-mark:hover .la-exclamation-mark__stem, .la-exclamation-mark.la-on .la-exclamation-mark__stem { animation: la-exclamation-mark-shout 1.05s both; }
.la-exclamation-mark:hover .la-exclamation-mark__dot, .la-exclamation-mark.la-on .la-exclamation-mark__dot { animation: la-exclamation-mark-bold 1.05s both; }
.la-exclamation-mark:hover .la-exclamation-mark__fx-ray, .la-exclamation-mark.la-on .la-exclamation-mark__fx-ray { animation: la-exclamation-mark-burst 1.05s both; }
@keyframes la-exclamation-mark-shout {
  0% { stroke-width: 2; stroke-dasharray: 1.05 1.05; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32%, 38% { stroke-width: 2; stroke-dasharray: .12 1.05; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  46%, 66% { stroke-width: 3.8; stroke-dasharray: 1.05 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-width: 2; stroke-dasharray: 1.05 1.05; }
}
@keyframes la-exclamation-mark-bold {
  0%, 38% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  46%, 66% { stroke-width: 3.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { stroke-width: 2; }
}
@keyframes la-exclamation-mark-burst {
  0%, 44% { opacity: 0; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, start); }
  44.1% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  54%, 64% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  73% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.6; animation-timing-function: steps(1, start); }
  73.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.6; }
}
@media (prefers-reduced-motion: reduce) { .la-exclamation-mark .la-exclamation-mark__stem, .la-exclamation-mark .la-exclamation-mark__dot, .la-exclamation-mark .la-exclamation-mark__fx-ray { animation: none !important; } }
`

export function ExclamationMarkIcon({ size = 24, animate, className, ...props }: ExclamationMarkIconProps) {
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
      className={`la-exclamation-mark${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-exclamation-mark__stem" pathLength={1} d="M12 15V4" />
      <path className="la-exclamation-mark__dot" d="M12 20h.01" />
      <path className="la-exclamation-mark__fx-ray" pathLength={1} d="M7.5 10H3" />
      <path className="la-exclamation-mark__fx-ray" pathLength={1} d="M8 5.2 4.2 3" />
      <path className="la-exclamation-mark__fx-ray" pathLength={1} d="M8 14.8 4.2 17" />
      <path className="la-exclamation-mark__fx-ray" pathLength={1} d="M16.5 10H21" />
      <path className="la-exclamation-mark__fx-ray" pathLength={1} d="M16 5.2 19.8 3" />
      <path className="la-exclamation-mark__fx-ray" pathLength={1} d="M16 14.8 19.8 17" />
    </svg>
  )
}

export default ExclamationMarkIcon
