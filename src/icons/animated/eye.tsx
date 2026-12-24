import { type SVGProps, useId } from 'react'

export interface EyeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking: the eye looks left, then right, and comes back to the middle with its pupil wide and dark and a shine in
// it, before it narrows again.
const css = `
.la-eye .la-eye__shine { transform-box: view-box; transform-origin: 10.4px 10.4px; transform: scale(0); }
.la-eye:hover .la-eye__iris, .la-eye.la-on .la-eye__iris { animation: la-eye-iris 1.1s both; }
.la-eye:hover .la-eye__shine, .la-eye.la-on .la-eye__shine { animation: la-eye-shine 1.1s both; }
@keyframes la-eye-iris {
  0%, 5.45% { transform: none; r: 3px; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.27%, 26.36% { transform: translateX(-3.6px); r: 3px; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.91%, 50% { transform: translateX(3.6px); r: 3px; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.64% { transform: none; r: 2.2px; stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.27% { transform: none; r: 2.2px; stroke-width: 4.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27%, 100% { transform: none; r: 3px; stroke-width: 2px; }
}
@keyframes la-eye-shine {
  0%, 58.18% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  69.09%, 76.36% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.27%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-eye .la-eye__iris, .la-eye .la-eye__shine { animation: none !important; } }
`

export function EyeIcon({ size = 24, animate, className, ...props }: EyeIconProps) {
  const id = `la-eye-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-eye${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-shine`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-eye__shine" cx="10.4" cy="10.4" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <g mask={`url(#${id}-shine)`}>
        <circle className="la-eye__iris" cx="12" cy="12" r="3" />
      </g>
    </svg>
  )
}

export default EyeIcon
