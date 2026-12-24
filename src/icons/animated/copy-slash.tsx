import type { SVGProps } from 'react'

export interface CopySlashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sliced: the front sheet slides onto the original, so the two are one page; the slash strikes right across it from
// corner to corner and cuts it in two, one half drops off, is held, and is put back; then the copy is pulled off
// whole and laid in its place.
const css = `
.la-copy-slash__sheet { transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-slash__fx-knife { opacity: 0; transform-box: view-box; transform-origin: 15px 15px; }
.la-copy-slash__fx-upper, .la-copy-slash__fx-lower { opacity: 0; }
.la-copy-slash:hover .la-copy-slash__sheet, .la-copy-slash.la-on .la-copy-slash__sheet { animation: la-copy-slash-sheet 1.03s both; }
.la-copy-slash:hover .la-copy-slash__whole, .la-copy-slash.la-on .la-copy-slash__whole { animation: la-copy-slash-whole 1.03s both; }
.la-copy-slash:hover .la-copy-slash__slash, .la-copy-slash.la-on .la-copy-slash__slash { animation: la-copy-slash-slash 1.03s both; }
.la-copy-slash:hover .la-copy-slash__fx-knife, .la-copy-slash.la-on .la-copy-slash__fx-knife { animation: la-copy-slash-knife 1.03s both; }
.la-copy-slash:hover .la-copy-slash__fx-upper, .la-copy-slash.la-on .la-copy-slash__fx-upper { animation: la-copy-slash-upper 1.03s both; }
.la-copy-slash:hover .la-copy-slash__fx-lower, .la-copy-slash.la-on .la-copy-slash__fx-lower { animation: la-copy-slash-lower 1.03s both; }
@keyframes la-copy-slash-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  13.59% { transform: translate(-2px, -2px); animation-timing-function: steps(1, end); }
  13.69% { transform: translate(-6px, -6px); animation-timing-function: steps(1, end); }
  67.96% { transform: translate(-1.6px, -1.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.38%, 100% { transform: none; }
}
@keyframes la-copy-slash-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  29.13% { opacity: 0; animation-timing-function: steps(1, end); }
  64.08%, 100% { opacity: 1; }
}
@keyframes la-copy-slash-slash {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.39% { opacity: 0; animation-timing-function: steps(1, end); }
  64.08%, 100% { opacity: 1; }
}
@keyframes la-copy-slash-knife {
  0% { opacity: 0; stroke-width: 2px; transform: none; animation-timing-function: steps(1, end); }
  20.39% { opacity: 1; stroke-width: 2px; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.13% { opacity: 1; stroke-width: .9px; transform: scale(2.23); animation-timing-function: steps(1, end); }
  29.22%, 100% { opacity: 0; stroke-width: .9px; transform: scale(2.23); }
}
@keyframes la-copy-slash-upper {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  29.13% { opacity: 1; animation-timing-function: steps(1, end); }
  64.08%, 100% { opacity: 0; }
}
@keyframes la-copy-slash-lower {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  29.13% { opacity: 1; transform: translate(1.5px, 1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.81% { opacity: 1; transform: translate(5px, 5px); }
  53.4% { opacity: 1; transform: translate(5px, 5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.98% { opacity: 1; transform: translate(1.5px, 1.5px); animation-timing-function: steps(1, end); }
  64.08%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-copy-slash .la-copy-slash__sheet, .la-copy-slash .la-copy-slash__whole, .la-copy-slash .la-copy-slash__slash, .la-copy-slash .la-copy-slash__fx-knife, .la-copy-slash .la-copy-slash__fx-upper, .la-copy-slash .la-copy-slash__fx-lower { animation: none !important; } }
`

export function CopySlashIcon({ size = 24, animate, className, ...props }: CopySlashIconProps) {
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
      className={`la-copy-slash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      <g className="la-copy-slash__sheet">
        <g className="la-copy-slash__whole">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        </g>
        <line className="la-copy-slash__slash" x1="12" x2="18" y1="18" y2="12" />
        <path className="la-copy-slash__fx-knife" d="M12 18l6-6" />
        <path className="la-copy-slash__fx-upper" d="M8.6 21.4A2 2 0 0 1 8 20V10a2 2 0 0 1 2-2h10a2 2 0 0 1 1.4.6z" />
        <path className="la-copy-slash__fx-lower" d="M21.4 8.6A2 2 0 0 1 22 10v10a2 2 0 0 1-2 2H10a2 2 0 0 1-1.4-.6z" />
      </g>
    </svg>
  )
}

export default CopySlashIcon
