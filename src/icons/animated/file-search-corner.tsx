import { useId, type SVGProps } from 'react'

export interface FileSearchCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searching the file: the magnifying glass leaves its corner, sweeps over the page from the top to the bottom, and back in its
// place it lights up solid: found. While it is away the page closes up behind it (the __fx-heal line).
const css = `
.la-file-search-corner__lens, .la-file-search-corner__fx-solid { transform-box: view-box; transform-origin: 16px 17px; }
.la-file-search-corner__fx-solid, .la-file-search-corner__fx-heal { opacity: 0; }
.la-file-search-corner:hover .la-file-search-corner__lens, .la-file-search-corner.la-on .la-file-search-corner__lens { animation: la-file-search-corner-lens 1s both; }
.la-file-search-corner:hover .la-file-search-corner__fx-solid, .la-file-search-corner.la-on .la-file-search-corner__fx-solid { animation: la-file-search-corner-solid 1s both; }
.la-file-search-corner:hover .la-file-search-corner__fx-heal, .la-file-search-corner.la-on .la-file-search-corner__fx-heal { animation: la-file-search-corner-heal 1s both; }
@keyframes la-file-search-corner-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  23% { transform: translate(-6.8px, -9.2px) scale(1.05); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  44% { transform: translate(-6.8px, -2.4px) scale(1.05); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  63%, 100% { transform: none; }
}
@keyframes la-file-search-corner-solid {
  0%, 63% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  63.1% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  97.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-file-search-corner-heal {
  0%, 5.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 37% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  54.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-search-corner .la-file-search-corner__lens, .la-file-search-corner .la-file-search-corner__fx-solid, .la-file-search-corner .la-file-search-corner__fx-heal { animation: none !important; } }
`

export function FileSearchCornerIcon({ size = 24, animate, className, ...props }: FileSearchCornerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-file-search-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-search-corner-clear-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-file-search-corner__lens" fill="#000" stroke="#000" strokeWidth={4.6}>
            <circle cx="16" cy="17" r="3" />
            <path d="m21 22-2.88-2.88" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-file-search-corner-clear-${uid})`}>
        <path d="M11.1 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.589 3.588A2.4 2.4 0 0 1 20 8v3.25" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-search-corner__fx-heal" pathLength={1} d="M20 11.25V20a2 2 0 0 1-2 2H11.1" />
      </g>
      <g className="la-file-search-corner__lens">
        <circle className="la-file-search-corner__fx-solid" cx="16" cy="17" r="3" fill="currentColor" />
        <circle cx="16" cy="17" r="3" />
        <path d="m21 22-2.88-2.88" />
      </g>
    </svg>
  )
}

export default FileSearchCornerIcon
