import { useId, type SVGProps } from 'react'

export interface GitForkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Forking: the two copies slide back along their lines, become one and sink into the original; then one commit climbs
// out of it to the junction and splits in two, each half running out to its own end and pulling its line behind it.
// The copies ride the lines with offset-path; a mask riding with them keeps the lines and the original out of them.
const css = `
.la-git-fork .la-git-fork__l { offset-path: path('M6 6V11C6 11.6 6.4 12 7 12H12V18'); offset-rotate: 0deg; offset-anchor: 6px 6px; transform-box: view-box; transform-origin: 6px 6px; }
.la-git-fork .la-git-fork__r { offset-path: path('M18 6V11C18 11.6 17.6 12 17 12H12V18'); offset-rotate: 0deg; offset-anchor: 18px 6px; transform-box: view-box; transform-origin: 18px 6px; }
.la-git-fork:hover .la-git-fork__l, .la-git-fork.la-on .la-git-fork__l { animation: la-git-fork-ride 1.1s both; }
.la-git-fork:hover .la-git-fork__r, .la-git-fork.la-on .la-git-fork__r { animation: la-git-fork-ride 1.1s both; }
.la-git-fork:hover .la-git-fork__bar, .la-git-fork.la-on .la-git-fork__bar { animation: la-git-fork-spread 1.1s both; }
.la-git-fork:hover .la-git-fork__stem, .la-git-fork.la-on .la-git-fork__stem { animation: la-git-fork-climb 1.1s both; }
@keyframes la-git-fork-ride {
  0%, 3% { offset-distance: 0px; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  25% { offset-distance: 11.592px; animation-timing-function: linear; }
  33%, 40% { offset-distance: 17.592px; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  52%, 57% { offset-distance: 11.592px; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  88%, 100% { offset-distance: 0px; }
}
@keyframes la-git-fork-spread {
  0%, 3% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  25% { stroke-dasharray: .02 2; stroke-dashoffset: -.49; opacity: 1; animation-timing-function: steps(1, end); }
  25.1%, 56.9% { stroke-dasharray: .02 2; stroke-dashoffset: -.49; opacity: 0; animation-timing-function: steps(1, end); }
  57% { stroke-dasharray: .02 2; stroke-dashoffset: -.49; opacity: 1; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  88%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-git-fork-climb {
  0%, 25% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: linear; }
  33% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.95; opacity: 1; animation-timing-function: steps(1, end); }
  33.1%, 39.9% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.95; opacity: 0; animation-timing-function: steps(1, end); }
  40% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: -.95; opacity: 1; animation-timing-function: cubic-bezier(.3, .3, .4, 1); }
  52%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-git-fork .la-git-fork__l, .la-git-fork .la-git-fork__r, .la-git-fork .la-git-fork__bar, .la-git-fork .la-git-fork__stem { animation: none !important; } }
`

export function GitForkIcon({ size = 24, animate, className, ...props }: GitForkIconProps) {
  const mask = `la-git-fork-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-git-fork${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-git-fork__l" cx="6" cy="6" r="2.9" fill="#000" stroke="none" />
          <circle className="la-git-fork__r" cx="18" cy="6" r="2.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <circle cx="12" cy="18" r="3" />
        <path className="la-git-fork__bar" pathLength={1} d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" />
        <path className="la-git-fork__stem" pathLength={1} d="M12 12v3" />
      </g>
      <circle className="la-git-fork__l" cx="6" cy="6" r="3" />
      <circle className="la-git-fork__r" cx="18" cy="6" r="3" />
    </svg>
  )
}

export default GitForkIcon
