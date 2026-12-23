import { useId, type SVGProps } from 'react'

export interface HdIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The stream catches up: the picture breaks up into big blocks, then sharpens to chunky 8-bit letters, and at last full quality
// sweeps across the screen, crisp and bright, before it settles back.
const css = `
.la-hd .la-hd__fx-coarse, .la-hd .la-hd__fx-coarse-b, .la-hd .la-hd__fx-mid, .la-hd .la-hd__fx-bright { opacity: 0; }
.la-hd:hover .la-hd__letters, .la-hd.la-on .la-hd__letters { animation: la-hd-letters 1.3s both; }
.la-hd:hover .la-hd__fx-coarse, .la-hd.la-on .la-hd__fx-coarse { animation: la-hd-fx-coarse 1.3s both; }
.la-hd:hover .la-hd__fx-coarse-b, .la-hd.la-on .la-hd__fx-coarse-b { animation: la-hd-fx-coarse-b 1.3s both; }
.la-hd:hover .la-hd__fx-mid, .la-hd.la-on .la-hd__fx-mid { animation: la-hd-fx-mid 1.3s both; }
.la-hd:hover .la-hd__fx-bright, .la-hd.la-on .la-hd__fx-bright { animation: la-hd-fx-bright 1.3s both; }
.la-hd:hover .la-hd__low-wipe, .la-hd.la-on .la-hd__low-wipe { animation: la-hd-low-wipe 1.3s both; }
.la-hd:hover .la-hd__bright-wipe, .la-hd.la-on .la-hd__bright-wipe { animation: la-hd-bright-wipe 1.3s both; }
.la-hd:hover .la-hd__letter-wipe, .la-hd.la-on .la-hd__letter-wipe { animation: la-hd-letter-wipe 1.3s both; }
@keyframes la-hd-letters {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.62% { opacity: 0; animation-timing-function: steps(1, end); }
  75.38% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-hd-fx-coarse {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; animation-timing-function: steps(1, end); }
  13.08% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hd-fx-coarse-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.08% { opacity: 1; animation-timing-function: steps(1, end); }
  22.31% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hd-fx-mid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.31% { opacity: 1; animation-timing-function: steps(1, end); }
  60% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hd-fx-bright {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  40.77% { opacity: 1; animation-timing-function: steps(1, end); }
  94.62% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-hd-low-wipe {
  0% { transform: none; animation-timing-function: linear; }
  41.54% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.46% { transform: translateX(20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-hd-bright-wipe {
  0% { transform: translateX(-20px); animation-timing-function: linear; }
  41.54% { transform: translateX(-20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.46% { transform: none; animation-timing-function: linear; }
  76.15% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.85% { transform: translateX(20px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-hd-letter-wipe {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.62% { transform: translateX(-20px); animation-timing-function: linear; }
  76.15% { transform: translateX(-20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.85% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hd .la-hd__letters, .la-hd .la-hd__fx-coarse, .la-hd .la-hd__fx-coarse-b, .la-hd .la-hd__fx-mid, .la-hd .la-hd__fx-bright, .la-hd .la-hd__low-wipe, .la-hd .la-hd__bright-wipe, .la-hd .la-hd__letter-wipe { animation: none !important; } }
`

export function HdIcon({ size = 24, animate, className, ...props }: HdIconProps) {
  const uid = `la-hd-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-hd${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-low`}><rect className="la-hd__low-wipe" x="2" y="4" width="20" height="16" /></clipPath>
        <clipPath id={`${uid}-bright`}><rect className="la-hd__bright-wipe" x="2" y="4" width="20" height="16" /></clipPath>
        <clipPath id={`${uid}-letter`}><rect className="la-hd__letter-wipe" x="2" y="4" width="20" height="16" /></clipPath>
        <mask id={`${uid}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={2.2} d="M10 12H6M10 15V9M6 15V9M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" />
        </mask>
      </defs>
      <g clipPath={`url(#${uid}-low)`} fill="currentColor" stroke="none">
        <path className="la-hd__fx-coarse" d="M4 8h4v4h-4zM12 8h4v4h-4zM8 12h4v4h-4zM16 12h4v4h-4z" />
        <path className="la-hd__fx-coarse-b" d="M7 7.5h2.5v2.5h-2.5zM9.5 7.5h2.5v2.5h-2.5zM14.5 7.5h2.5v2.5h-2.5zM4.5 10h2.5v2.5h-2.5zM12 10h2.5v2.5h-2.5zM17 10h2.5v2.5h-2.5zM4.5 12.5h2.5v2.5h-2.5zM7 12.5h2.5v2.5h-2.5zM12 12.5h2.5v2.5h-2.5zM14.5 12.5h2.5v2.5h-2.5z" />
        <path className="la-hd__fx-mid" d="M4.4 7.25h1.9v1.9h-1.9zM8.2 7.25h1.9v1.9h-1.9zM12 7.25h1.9v1.9h-1.9zM13.9 7.25h1.9v1.9h-1.9zM15.8 7.25h1.9v1.9h-1.9zM4.4 9.15h1.9v1.9h-1.9zM8.2 9.15h1.9v1.9h-1.9zM12 9.15h1.9v1.9h-1.9zM17.7 9.15h1.9v1.9h-1.9zM4.4 11.05h1.9v1.9h-1.9zM6.3 11.05h1.9v1.9h-1.9zM8.2 11.05h1.9v1.9h-1.9zM12 11.05h1.9v1.9h-1.9zM17.7 11.05h1.9v1.9h-1.9zM4.4 12.95h1.9v1.9h-1.9zM8.2 12.95h1.9v1.9h-1.9zM12 12.95h1.9v1.9h-1.9zM17.7 12.95h1.9v1.9h-1.9zM4.4 14.85h1.9v1.9h-1.9zM8.2 14.85h1.9v1.9h-1.9zM12 14.85h1.9v1.9h-1.9zM13.9 14.85h1.9v1.9h-1.9zM15.8 14.85h1.9v1.9h-1.9z" />
      </g>
      <g clipPath={`url(#${uid}-letter)`}>
        <g className="la-hd__letters">
          <path d="M10 12H6" />
          <path d="M10 15V9" />
          <path d="M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" />
          <path d="M6 15V9" />
        </g>
      </g>
      <g clipPath={`url(#${uid}-bright)`}>
        <rect className="la-hd__fx-bright" mask={`url(#${uid}-cut)`} x="2" y="5" width="20" height="14" rx="2" fill="currentColor" stroke="none" />
      </g>
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default HdIcon
