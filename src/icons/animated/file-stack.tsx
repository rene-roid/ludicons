import type { SVGProps } from 'react'

export interface FileStackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stacked, as in files: the front and the back page slide together onto the middle one until the three are one page, stay
// so for a beat, and are dealt out again.
const css = `
.la-file-stack:hover .la-file-stack__front, .la-file-stack.la-on .la-file-stack__front { animation: la-file-stack-front .9s both; }
.la-file-stack:hover .la-file-stack__back, .la-file-stack.la-on .la-file-stack__back { animation: la-file-stack-back .9s both; }
@keyframes la-file-stack-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31%, 45% { transform: translate(-5px, 5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-file-stack-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31%, 45% { transform: translate(5px, -5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-stack .la-file-stack__front, .la-file-stack .la-file-stack__back { animation: none !important; } }
`

export function FileStackIcon({ size = 24, animate, className, ...props }: FileStackIconProps) {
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
      className={`la-file-stack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-file-stack__back" d="M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1" />
      <path d="M16 16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1" />
      <path className="la-file-stack__front" d="M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z" />
    </svg>
  )
}

export default FileStackIcon
