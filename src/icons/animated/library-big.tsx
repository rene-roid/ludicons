import { type SVGProps } from 'react'

export interface LibraryBigIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This one: the leaning book stands up straight in the row and is inked in from the bottom up, the one that was
// picked; the ink runs down again and it leans back against the others.
const css = `
.la-library-big .la-library-big__lean { transform-box: view-box; transform-origin: 15.75px 12px; }
.la-library-big .la-library-big__fx-ink { opacity: 0; }
.la-library-big:hover .la-library-big__lean, .la-library-big.la-on .la-library-big__lean { animation: la-library-big-lean 1s both; }
.la-library-big:hover .la-library-big__fx-ink, .la-library-big.la-on .la-library-big__fx-ink { animation: la-library-big-ink 1s both; }
@keyframes la-library-big-lean {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24%, 62% { transform: translateX(2.3px) rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-library-big-ink {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
}
@media (prefers-reduced-motion: reduce) { .la-library-big .la-library-big__lean, .la-library-big .la-library-big__fx-ink { animation: none !important; } }
`

export function LibraryBigIcon({ size = 24, animate, className, ...props }: LibraryBigIconProps) {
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
      className={`la-library-big${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect width="8" height="18" x="3" y="3" rx="1" />
      <path d="M7 3v18" />
      <g className="la-library-big__lean">
        <path d="M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" />
        <path className="la-library-big__fx-ink" pathLength={1} strokeWidth={3} strokeLinecap="butt" d="M18.65 20.1 12.85 3.9" />
      </g>
    </svg>
  )
}

export default LibraryBigIcon
