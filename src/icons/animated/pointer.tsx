import { type SVGProps, useId } from 'react'

export interface PointerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A tap: the pointing finger is pressed down, and at the touch three short rays spring out above its tip; then the finger comes up again.
// The finger slides behind a clip that ends at the knuckles.
const css = `
.la-pointer .la-pointer__fx-ray { opacity: 0; }
.la-pointer:hover .la-pointer__finger, .la-pointer.la-on .la-pointer__finger { animation: la-pointer-finger 0.66s both; }
.la-pointer:hover .la-pointer__fx-ray, .la-pointer.la-on .la-pointer__fx-ray { animation: la-pointer-ray 0.66s both; }
@keyframes la-pointer-finger {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.73%, 51.52% { transform: translateY(4.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.79%, 100% { transform: none; }
}
@keyframes la-pointer-ray {
  0% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: steps(1, end); }
  21.21% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .97; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.88%, 40.91% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57.58% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  57.88%, 100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -.97; }
}
@media (prefers-reduced-motion: reduce) { .la-pointer .la-pointer__finger, .la-pointer .la-pointer__fx-ray { animation: none !important; } }
`

export function PointerIcon({ size = 24, animate, className, ...props }: PointerIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const knuckleId = `la-pointer-knuckle-${uid}`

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
      className={`la-pointer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={knuckleId}>
          <path d="M3 0h10v10.5H8v4.8H3z" />
        </clipPath>
      </defs>
      <path d="M22 14a8 8 0 0 1-8 8" />
      <path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
      <path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1" />
      <g clipPath={`url(#${knuckleId})`}>
        <path className="la-pointer__finger" d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10" />
      </g>
      <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      <path className="la-pointer__fx-ray" pathLength={1} d="M8 2.9V1.2" />
      <path className="la-pointer__fx-ray" pathLength={1} d="M3.9 4.3 2.4 2.8" />
      <path className="la-pointer__fx-ray" pathLength={1} d="M12.1 4.3l1.5-1.5" />
    </svg>
  )
}

export default PointerIcon
