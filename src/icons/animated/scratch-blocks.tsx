import { type SVGProps, useId } from 'react'

export interface ScratchBlocksIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The program runs: ink runs down through the first block and on into the one snapped on below it, both are lit
// for a beat with a white joint between them, and it runs out in the same order.
const css = `
.la-scratch-blocks .la-scratch-blocks__fx-one, .la-scratch-blocks .la-scratch-blocks__fx-two { opacity: 0; }
.la-scratch-blocks:hover .la-scratch-blocks__fx-one, .la-scratch-blocks.la-on .la-scratch-blocks__fx-one { animation: la-scratch-blocks-fx-one 1.05s both; }
.la-scratch-blocks:hover .la-scratch-blocks__fx-two, .la-scratch-blocks.la-on .la-scratch-blocks__fx-two { animation: la-scratch-blocks-fx-two 1.05s both; }
@keyframes la-scratch-blocks-fx-one {
  0%, 1.9% { opacity: 1; transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  28.57%, 57.14% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.81%, 100% { opacity: 1; transform: translateY(15px); }
}
@keyframes la-scratch-blocks-fx-two {
  0%, 20% { opacity: 1; transform: translateY(-13px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  45.71%, 68.57% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { opacity: 1; transform: translateY(13px); }
}
@media (prefers-reduced-motion: reduce) { .la-scratch-blocks .la-scratch-blocks__fx-one, .la-scratch-blocks .la-scratch-blocks__fx-two { animation: none !important; } }
`

export function ScratchBlocksIcon({ size = 24, animate, className, ...props }: ScratchBlocksIconProps) {
  const id = `la-scratch-blocks-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-scratch-blocks${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-first`}>
          <path d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3V1h18z" />
        </clipPath>
        <clipPath id={`${id}-second`}>
          <path d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3v11h18z" />
        </clipPath>
        <mask id={`${id}-joint`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M19 5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 20H5a2 2 0 0 1-2-2V5.286c0-.394.11-.785.36-1.09a6 6 0 0 1 9.168-.133C12.996 4.6 13.637 5 14.35 5z" fill="#fff" stroke="none" />
          <path d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3" stroke="#000" />
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-scratch-blocks__fx-two" fill="#000" stroke="none" d="M4 10.5h16v12.5H4z" />
        </mask>
      </defs>
      <path d="M19 5a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-5.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 20H5a2 2 0 0 1-2-2V5.286c0-.394.11-.785.36-1.09a6 6 0 0 1 9.168-.133C12.996 4.6 13.637 5 14.35 5z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M21 12h-7.586a1 1 0 0 0-.707.293l-1.414 1.414a1 1 0 0 1-.707.293H8.414a1 1 0 0 1-.707-.293l-1.414-1.414A1 1 0 0 0 5.586 12H3" />
      </g>
      <g mask={`url(#${id}-joint)`} fill="currentColor" stroke="none">
        <g clipPath={`url(#${id}-first)`}>
          <path className="la-scratch-blocks__fx-one" d="M3 1h18v15H3z" />
        </g>
        <g clipPath={`url(#${id}-second)`}>
          <path className="la-scratch-blocks__fx-two" d="M3 10.5h18v12.5H3z" />
        </g>
      </g>
    </svg>
  )
}

export default ScratchBlocksIcon
