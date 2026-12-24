import { useId, type SVGProps } from 'react'

export interface FilePenLineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed: the pen, inked in solid, goes to the start of the line and writes a signature across the page with a swing of the wrist,
// then steps aside to show it; as it goes back the ink runs back down to the stub of the line.
// The signature starts as the short line itself. A mask riding with the pen keeps the page clear of it.
const css = `
.la-file-pen-line__pen { transform-box: view-box; transform-origin: 13px 18px; }
.la-file-pen-line__fx-sign, .la-file-pen-line__fx-band { opacity: 0; }
.la-file-pen-line:hover .la-file-pen-line__pen, .la-file-pen-line.la-on .la-file-pen-line__pen { animation: la-file-pen-line-write 1.25s both; }
.la-file-pen-line:hover .la-file-pen-line__nib, .la-file-pen-line.la-on .la-file-pen-line__nib { animation: la-file-pen-line-ink 1.25s both; }
.la-file-pen-line:hover .la-file-pen-line__fx-sign, .la-file-pen-line.la-on .la-file-pen-line__fx-sign { animation: la-file-pen-line-sign 1.25s both; }
.la-file-pen-line:hover .la-file-pen-line__fx-band, .la-file-pen-line.la-on .la-file-pen-line__fx-band { animation: la-file-pen-line-band 1.25s both; }
@keyframes la-file-pen-line-band {
  0%, 4.9% { opacity: 0; }
  5%, 90% { opacity: 1; }
  90.1%, 100% { opacity: 0; }
}
@keyframes la-file-pen-line-ink {
  0%, 5% { fill: transparent; animation-timing-function: steps(1, end); }
  5.1%, 88% { fill: currentColor; animation-timing-function: linear; }
  94%, 100% { fill: transparent; }
}
@keyframes la-file-pen-line-write {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  13% { transform: translate(-5px, 0px) rotate(-6deg) scale(0.92); animation-timing-function: linear; }
  17.11% { transform: translate(-2.75px, -1.16px) rotate(-7.6deg) scale(0.92); animation-timing-function: linear; }
  21.22% { transform: translate(-2.11px, -3.79px) rotate(-9.2deg) scale(0.92); animation-timing-function: linear; }
  25.33% { transform: translate(-1.46px, -6.28px) rotate(-10.8deg) scale(0.92); animation-timing-function: linear; }
  29.44% { transform: translate(-0.44px, -4.59px) rotate(-12.4deg) scale(0.92); animation-timing-function: linear; }
  33.56% { transform: translate(-0.56px, -2.01px) rotate(-14deg) scale(0.92); animation-timing-function: linear; }
  37.67% { transform: translate(0.4px, -0.17px) rotate(-15.600000000000001deg) scale(0.92); animation-timing-function: linear; }
  41.78% { transform: translate(1.29px, -2.74px) rotate(-17.200000000000003deg) scale(0.92); animation-timing-function: linear; }
  45.89% { transform: translate(2.62px, -2.04px) rotate(-18.8deg) scale(0.92); animation-timing-function: linear; }
  50% { transform: translate(3.8px, 0px) rotate(-20.4deg) scale(0.92); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 74% { transform: translate(7.6px, 2.4px) rotate(-44deg) scale(0.95); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-file-pen-line-sign {
  0%, 13% { opacity: 0; stroke-dasharray: .03 2; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; stroke-dasharray: .03 2; animation-timing-function: linear; }
  50%, 74% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: ease-in-out; }
  89% { opacity: 1; stroke-dasharray: .03 2; animation-timing-function: steps(1, end); }
  89.1%, 100% { opacity: 0; stroke-dasharray: .03 2; }
}
@media (prefers-reduced-motion: reduce) { .la-file-pen-line .la-file-pen-line__pen, .la-file-pen-line .la-file-pen-line__nib, .la-file-pen-line .la-file-pen-line__fx-sign, .la-file-pen-line .la-file-pen-line__fx-band { animation: none !important; } }
`

export function FilePenLineIcon({ size = 24, animate, className, ...props }: FilePenLineIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-pen-line${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-pen-line-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-pen-line__pen" d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" fill="#000" stroke="#000" strokeWidth={5} />
        </mask>
        <mask id={`la-file-pen-line-bands-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-pen-line__fx-band" d="M17.4 8.6 22.4 13.6M12.6 13.2 17.8 18.4" stroke="#000" strokeWidth={1.2} />
        </mask>
      </defs>
      <path d="M14.487 7.858A1 1 0 0 1 14 7V2" />
      <g mask={`url(#la-file-pen-line-clear-${id})`}>
        <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" />
        <path d="M8 18h1" />
        <path className="la-file-pen-line__fx-sign" pathLength={1} d="M8 18L9 18C11.2 18 10.6 11.4 12 11.4C13.4 11.4 11.6 18 13 18C14.2 18 13.8 14.6 15 14.6C16.2 14.6 14.9 18 16.8 18" />
      </g>
      <g mask={`url(#la-file-pen-line-bands-${id})`} className="la-file-pen-line__pen">
        <path className="la-file-pen-line__nib" d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" />
      </g>
    </svg>
  )
}

export default FilePenLineIcon
