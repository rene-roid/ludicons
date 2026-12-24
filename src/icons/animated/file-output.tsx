import { useId, type SVGProps } from 'react'

export interface FileOutputIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sent: the arrow draws back and is folded into a paper plane, which is pulled back and thrown, out through the gap in the wall
// and away, with the wind behind it; then the next arrow comes up to the door.
// The plane leaves the frame, so the icon lets it show.
const css = `
.la-file-output { overflow: visible; }
.la-file-output__fx-plane { transform-box: view-box; transform-origin: 9px 15px; }
.la-file-output__fx-plane, .la-file-output__fx-wind { opacity: 0; }
.la-file-output:hover .la-file-output__arrow, .la-file-output.la-on .la-file-output__arrow { animation: la-file-output-arrow 1.15s both; }
.la-file-output:hover .la-file-output__fx-plane, .la-file-output.la-on .la-file-output__fx-plane { animation: la-file-output-fly 1.15s both; }
.la-file-output:hover .la-file-output__fx-wind, .la-file-output.la-on .la-file-output__fx-wind { animation: la-file-output-wind 1.15s both; }
@keyframes la-file-output-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  13% { opacity: 1; transform: translateX(3px); animation-timing-function: steps(1, end); }
  13.1%, 63% { opacity: 0; transform: translateX(17px); animation-timing-function: steps(1, end); }
  63.1% { opacity: 1; transform: translateX(17px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  92%, 100% { opacity: 1; transform: none; }
}
@keyframes la-file-output-fly {
  0%, 13% { opacity: 0; transform: translateX(3px) scale(.6); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: translateX(3px) scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22%, 27% { opacity: 1; transform: translateX(3px); animation-timing-function: ease-in-out; }
  37%, 40% { opacity: 1; transform: translateX(4.6px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  58% { opacity: 1; transform: translateX(-20px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateX(-20px); }
}
@keyframes la-file-output-wind {
  0%, 53% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  53.1% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  62% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  69% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  69.1%, 100% { opacity: 0; stroke-dasharray: .6 2; stroke-dashoffset: -0.98; }
}
@media (prefers-reduced-motion: reduce) { .la-file-output .la-file-output__arrow, .la-file-output .la-file-output__fx-plane, .la-file-output .la-file-output__fx-wind { animation: none !important; } }
`

export function FileOutputIcon({ size = 24, animate, className, ...props }: FileOutputIconProps) {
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
      className={`la-file-output${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-output-inside-${id}`}><path d="M0 0h19v24H0z" /></clipPath>
      </defs>
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M4 9.344V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-1.821-1.172" />
      <path className="la-file-output__fx-wind" pathLength={1} d="M16 13H5.5" />
      <path className="la-file-output__fx-wind" pathLength={1} d="M13 17H3" />
      <g clipPath={`url(#la-file-output-inside-${id})`}>
        <g className="la-file-output__arrow">
          <path d="m7 12-3 3" />
          <path d="m7 18-3-3h8" />
        </g>
      </g>
      <path className="la-file-output__fx-plane" d="M2.6 14.4 14.2 10.7 11.6 19.6 8.9 16.9 7.7 19 6.6 15.7zM6.9 15.5 8.9 16.6 14 10.9z" fill="currentColor" fillRule="evenodd" stroke="none" />
    </svg>
  )
}

export default FileOutputIcon
