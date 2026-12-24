import { type SVGProps } from 'react'

export interface FilesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stacked: the two pages slide together until they are one, stay so for a beat, and are dealt out again into two.
const css = `
.la-files:hover .la-files__front, .la-files.la-on .la-files__front { animation: la-files-front 0.85s both; }
.la-files:hover .la-files__back, .la-files.la-on .la-files__back { animation: la-files-back 0.85s both; }
@keyframes la-files-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.41%, 44.71% { transform: translate(-3px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.94%, 100% { transform: none; }
}
@keyframes la-files-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.41%, 44.71% { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-files .la-files__front, .la-files .la-files__back { animation: none !important; } }
`

export function FilesIcon({ size = 24, animate, className, ...props }: FilesIconProps) {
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
      className={`la-files${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-files__front">
        <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
        <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />
      </g>
      <path className="la-files__back" d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />
    </svg>
  )
}

export default FilesIcon
