import { type SVGProps } from 'react'

export interface LinkInterlockedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked: the two links slip deep into each other until they sit tight, hold, and ease back again.
const css = `
.la-link-interlocked:hover .la-link-interlocked__up, .la-link-interlocked.la-on .la-link-interlocked__up { animation: la-link-interlocked-up 0.9s both; }
.la-link-interlocked:hover .la-link-interlocked__low, .la-link-interlocked.la-on .la-link-interlocked__low { animation: la-link-interlocked-low 0.9s both; }
@keyframes la-link-interlocked-up {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.33%, 53.33% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@keyframes la-link-interlocked-low {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33.33%, 53.33% { transform: translate(2px, -2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-link-interlocked .la-link-interlocked__up, .la-link-interlocked .la-link-interlocked__low { animation: none !important; } }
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
      <path className="la-link-interlocked__up" d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-.72.71" />
      <path className="la-link-interlocked__low" d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l.71-.71" />
    </svg>
  )
}

export default LinkInterlockedIcon
