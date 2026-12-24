import { useId, type SVGProps } from 'react'

export interface PackagePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Relabelled: the pen goes to the edge of the box, runs back along it wiping the line out, and draws it again
// in one stroke before it returns to its place. The pen, drawn fatter in a mask, keeps a clear edge while it is
// over the box.
const css = `
.la-package-pen:hover .la-package-pen__outline, .la-package-pen.la-on .la-package-pen__outline { animation: la-package-pen-outline 1.1s both; }
.la-package-pen:hover .la-package-pen__pen, .la-package-pen.la-on .la-package-pen__pen { animation: la-package-pen-pen 1.1s both; }
.la-package-pen:hover .la-package-pen__over, .la-package-pen.la-on .la-package-pen__over { animation: la-package-pen-pen 1.1s both; }
@keyframes la-package-pen-outline {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  13% { stroke-dasharray: 1.0 2.1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 41% { stroke-dasharray: .862 2.1; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  70% { stroke-dasharray: 1.0 2.1; animation-timing-function: steps(1, end); }
  70.1%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-package-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translate(-3.6px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 41% { transform: translate(-8.7px, -4.1px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  70%, 73% { transform: translate(-3.6px, -1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-package-pen .la-package-pen__outline, .la-package-pen .la-package-pen__pen, .la-package-pen .la-package-pen__over { animation: none !important; } }
`

export function PackagePenIcon({ size = 24, animate, className, ...props }: PackagePenIconProps) {
  const id = `la-package-pen-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-package-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-clear`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-package-pen__over" fill="#000" stroke="#000" strokeWidth={4.4} d="M16.511 21.141a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .599.626z" />
        </mask>
      </defs>
      <path className="la-package-pen__outline" pathLength={1} d="M21 9.114V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l5.087 2.907" />
      <g mask={`url(#${id}-clear)`}>
        <path d="M12 14.34V12l8.71-5" />
        <path d="M3.29 7 12 12" />
        <path d="m7.5 4.27 9 5.15" />
      </g>
      <path className="la-package-pen__pen" d="M16.511 21.141a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .599.626z" />
    </svg>
  )
}

export default PackagePenIcon
