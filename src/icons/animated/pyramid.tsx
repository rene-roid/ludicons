import { useId, type SVGProps } from 'react'

export interface PyramidIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Built the way the Egyptians did: three solid courses of stone drop into place one on top of the other, the base first and
// the capstone last. It stands solid for a beat, then is taken down again from the top.
const css = `
.la-pyramid .la-pyramid__fx-base { opacity: 0; }
.la-pyramid .la-pyramid__fx-middle { opacity: 0; }
.la-pyramid .la-pyramid__fx-cap { opacity: 0; }
.la-pyramid:hover .la-pyramid__fx-base, .la-pyramid.la-on .la-pyramid__fx-base { animation: la-pyramid-base 1.1s both; }
.la-pyramid:hover .la-pyramid__fx-middle, .la-pyramid.la-on .la-pyramid__fx-middle { animation: la-pyramid-middle 1.1s both; }
.la-pyramid:hover .la-pyramid__fx-cap, .la-pyramid.la-on .la-pyramid__fx-cap { animation: la-pyramid-cap 1.1s both; }
@keyframes la-pyramid-base {
  0%, 2.9% { opacity: 0; transform: translateY(-5px); animation-timing-function: step-end; }
  3% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  14%, 93.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  94%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pyramid-middle {
  0%, 19.9% { opacity: 0; transform: translateY(-5px); animation-timing-function: step-end; }
  20% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  31%, 86.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  87%, 100% { opacity: 0; transform: none; }
}
@keyframes la-pyramid-cap {
  0%, 36.9% { opacity: 0; transform: translateY(-5px); animation-timing-function: step-end; }
  37% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  48%, 79.9% { opacity: 1; transform: none; animation-timing-function: step-end; }
  80%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pyramid .la-pyramid__fx-base, .la-pyramid .la-pyramid__fx-middle, .la-pyramid .la-pyramid__fx-cap { animation: none !important; } }
`

export function PyramidIcon({ size = 24, animate, className, ...props }: PyramidIconProps) {
  const uid = `la-pyramid-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-pyramid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={uid}>
          <path d="M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid})`} fill="currentColor" stroke="none">
        <path className="la-pyramid__fx-base" d="M3.78 13.14 12 18.12 20.22 13.14 22.4 16.3 12 22.6 1.6 16.3z" />
        <path className="la-pyramid__fx-middle" d="M6.9 8.62 12 11.71 17.1 8.62 19.28 11.79 12 16.2 4.72 11.79z" />
        <path className="la-pyramid__fx-cap" d="M12 1.25 12 1.25 12 1.25 16.16 7.27 12 9.79 7.84 7.27z" />
      </g>
      <path d="M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z" />
      <path d="M12 2v20" />
    </svg>
  )
}

export default PyramidIcon
