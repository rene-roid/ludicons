import { type SVGProps } from 'react'

export interface FoldersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Stacked: the two folders slide together until they are one, stay so for a beat, and are dealt out again into two.
const css = `
.la-folders:hover .la-folders__front, .la-folders.la-on .la-folders__front { animation: la-folders-front 0.85s both; }
.la-folders:hover .la-folders__back, .la-folders.la-on .la-folders__back { animation: la-folders-back 0.85s both; }
@keyframes la-folders-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.41%, 44.71% { transform: translate(-2px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.94%, 100% { transform: none; }
}
@keyframes la-folders-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.41%, 44.71% { transform: translate(3px, -3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-folders .la-folders__front, .la-folders .la-folders__back { animation: none !important; } }
`

export function FoldersIcon({ size = 24, animate, className, ...props }: FoldersIconProps) {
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
      className={`la-folders${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-folders__front" d="M20 5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2.5a1.5 1.5 0 0 1 1.2.6l.6.8a1.5 1.5 0 0 0 1.2.6z" />
      <path className="la-folders__back" d="M3 8.268a2 2 0 0 0-1 1.738V19a2 2 0 0 0 2 2h11a2 2 0 0 0 1.732-1" />
    </svg>
  )
}

export default FoldersIcon
