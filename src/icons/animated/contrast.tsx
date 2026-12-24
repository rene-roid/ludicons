import { type SVGProps, useId } from 'react'

export interface ContrastIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Light and dark change sides: ink closes in until the half disc is solid, it turns once round the dial, dark on one
// side and then on the other, and as it comes to rest it opens up again.
const css = `
.la-contrast .la-contrast__half { transform-box: view-box; transform-origin: 12px 12px; }
.la-contrast .la-contrast__hole { transform-box: view-box; transform-origin: 14.4px 12px; }
.la-contrast .la-contrast__fx-ink { opacity: 0; }
.la-contrast:hover .la-contrast__half, .la-contrast.la-on .la-contrast__half { animation: la-contrast-half 1.08s both; }
.la-contrast:hover .la-contrast__hole, .la-contrast.la-on .la-contrast__hole { animation: la-contrast-hole 1.08s both; }
.la-contrast:hover .la-contrast__fx-ink, .la-contrast.la-on .la-contrast__fx-ink { animation: la-contrast-ink 1.08s both; }
@keyframes la-contrast-half {
  0%, 11.11% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  79.63% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  79.81%, 100% { transform: none; }
}
@keyframes la-contrast-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  19.44%, 70.37% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  95.37%, 100% { transform: none; }
}
@keyframes la-contrast-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  95.56%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-contrast .la-contrast__half, .la-contrast .la-contrast__hole, .la-contrast .la-contrast__fx-ink { animation: none !important; } }
`

export function ContrastIcon({ size = 24, animate, className, ...props }: ContrastIconProps) {
  const id = `la-contrast-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-contrast${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-contrast__hole" fill="#000" stroke="#000" d="M12 18a6 6 0 0 0 0-12z" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <g className="la-contrast__half">
        <path d="M12 18a6 6 0 0 0 0-12z" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-contrast__fx-ink" fill="currentColor" stroke="none" d="M12 18a6 6 0 0 0 0-12z" />
        </g>
      </g>
    </svg>
  )
}

export default ContrastIcon
