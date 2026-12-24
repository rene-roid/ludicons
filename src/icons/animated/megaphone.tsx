import { type SVGProps, useId } from 'react'

export interface MegaphoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Announced: it is lifted a little, the voice runs through it from the mouthpiece to the horn as a wave of ink,
// and comes out at the front as two sound waves, one after the other.
const css = `
.la-megaphone { overflow: visible; }
.la-megaphone .la-megaphone__all { transform-box: view-box; transform-origin: 8px 14px; }
.la-megaphone .la-megaphone__fx-ink, .la-megaphone .la-megaphone__fx-wave-1, .la-megaphone .la-megaphone__fx-wave-2 { opacity: 0; }
.la-megaphone:hover .la-megaphone__all, .la-megaphone.la-on .la-megaphone__all { animation: la-megaphone-all 1.08s both; }
.la-megaphone:hover .la-megaphone__fx-ink, .la-megaphone.la-on .la-megaphone__fx-ink { animation: la-megaphone-ink 1.08s both; }
.la-megaphone:hover .la-megaphone__fx-wave-1, .la-megaphone.la-on .la-megaphone__fx-wave-1 { animation: la-megaphone-wave-1 1.08s both; }
.la-megaphone:hover .la-megaphone__fx-wave-2, .la-megaphone.la-on .la-megaphone__fx-wave-2 { animation: la-megaphone-wave-2 1.08s both; }
@keyframes la-megaphone-all {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.37% { transform: rotate(-8deg); animation-timing-function: linear; }
  66.67% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.22%, 100% { transform: none; }
}
@keyframes la-megaphone-ink {
  0% { opacity: 1; transform: translate(-19px, 0px); animation-timing-function: linear; }
  9.26% { opacity: 1; transform: translate(-19px, 0px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  34.26% { opacity: 1; transform: none; animation-timing-function: linear; }
  40.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  68.52%, 100% { opacity: 1; transform: translate(19px, 0px); }
}
@keyframes la-megaphone-wave-1 {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.6px, 0px); animation-timing-function: steps(1, end); }
  31.48% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.6px, 0px); animation-timing-function: linear; }
  44.44% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.029999999999999916px, 0px); animation-timing-function: linear; }
  55.56% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.57px, 0px); animation-timing-function: linear; }
  68.52% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.2px, 0px); animation-timing-function: steps(1, end); }
  68.61%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.2px, 0px); }
}
@keyframes la-megaphone-wave-2 {
  0% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.6px, 0px); animation-timing-function: steps(1, end); }
  44.44% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(-0.6px, 0px); animation-timing-function: linear; }
  57.41% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.029999999999999916px, 0px); animation-timing-function: linear; }
  68.52% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; transform: translate(0.57px, 0px); animation-timing-function: linear; }
  81.48% { opacity: 1; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.2px, 0px); animation-timing-function: steps(1, end); }
  81.57%, 100% { opacity: 0; stroke-dasharray: 0.01 2; stroke-dashoffset: -0.495; stroke-width: 0px; transform: translate(1.2px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-megaphone .la-megaphone__all, .la-megaphone .la-megaphone__fx-ink, .la-megaphone .la-megaphone__fx-wave-1, .la-megaphone .la-megaphone__fx-wave-2 { animation: none !important; } }
`

export function MegaphoneIcon({ size = 24, animate, className, ...props }: MegaphoneIconProps) {
  const id = `la-megaphone-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-megaphone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-horn`}>
          <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        </clipPath>
      </defs>
      <g className="la-megaphone__all">
        <g clipPath={`url(#${id}-horn)`}>
          <rect className="la-megaphone__fx-ink" x="2.5" y="2" width="19" height="16" fill="currentColor" stroke="none" />
        </g>
        <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
        <path d="M8 6v8" />
        <path className="la-megaphone__fx-wave-1" pathLength={1} d="M24.8 7.2a5.5 5.5 0 0 1 0 5.6" />
        <path className="la-megaphone__fx-wave-2" pathLength={1} d="M28 5.4a10 10 0 0 1 0 9.2" />
      </g>
    </svg>
  )
}

export default MegaphoneIcon
