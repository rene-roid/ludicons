import { type SVGProps, useId } from 'react'

export interface NotebookPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Doodling: the pen comes down and draws a star on the cover in one line without lifting, corner after corner; it
// turns solid as the line closes, and the ink fades as the pen goes home.
const css = `
.la-notebook-pen { overflow: visible; }
.la-notebook-pen__fx-star, .la-notebook-pen__fx-fill { opacity: 0; }
.la-notebook-pen:hover .la-notebook-pen__pen, .la-notebook-pen.la-on .la-notebook-pen__pen { animation: la-notebook-pen-pen 1.2s both; }
.la-notebook-pen:hover .la-notebook-pen__fx-star, .la-notebook-pen.la-on .la-notebook-pen__fx-star { animation: la-notebook-pen-star 1.2s both; }
.la-notebook-pen:hover .la-notebook-pen__fx-fill, .la-notebook-pen.la-on .la-notebook-pen__fx-fill { animation: la-notebook-pen-fill 1.2s both; }
@keyframes la-notebook-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  16% { transform: translate(0.7px, -2.7px); }
  20.6% { transform: translate(2.17px, 0.68px); }
  25.2% { transform: translate(5.84px, 1.03px); }
  29.8% { transform: translate(3.08px, 3.47px); }
  34.4% { transform: translate(3.87px, 7.07px); }
  39% { transform: translate(0.7px, 5.2px); }
  43.6% { transform: translate(-2.47px, 7.07px); }
  48.2% { transform: translate(-1.68px, 3.47px); }
  52.8% { transform: translate(-4.44px, 1.03px); }
  57.4% { transform: translate(-0.77px, 0.68px); }
  62% { transform: translate(0.7px, -2.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: translate(4.5px, -5px); }
  80% { transform: translate(4.5px, -5px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  94% { transform: none; }
  100% { transform: none; }
}
@keyframes la-notebook-pen-star {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
  62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-notebook-pen-fill {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; }
  82% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-pen .la-notebook-pen__pen, .la-notebook-pen .la-notebook-pen__fx-star, .la-notebook-pen .la-notebook-pen__fx-fill { animation: none !important; } }
`

export function NotebookPenIcon({ size = 24, animate, className, ...props }: NotebookPenIconProps) {
  const id = `la-notebook-pen-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-notebook-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-away`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-notebook-pen__pen" d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="#000" stroke="#000" strokeWidth={3.6} />
        </mask>
      </defs>
      <g mask={`url(#${id}-away)`}>
        <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <path className="la-notebook-pen__fx-star" pathLength={1} d="M12.80 9.20L14.27 12.58L17.94 12.93L15.18 15.37L15.97 18.97L12.80 17.10L9.63 18.97L10.42 15.37L7.66 12.93L11.33 12.58z" />
        <path className="la-notebook-pen__fx-fill" d="M12.80 9.20L14.27 12.58L17.94 12.93L15.18 15.37L15.97 18.97L12.80 17.10L9.63 18.97L10.42 15.37L7.66 12.93L11.33 12.58z" fill="currentColor" />
      </g>
      <path className="la-notebook-pen__pen" d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default NotebookPenIcon
