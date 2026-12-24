import { type SVGProps, useId } from 'react'

export interface MegaphoneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Silenced: the slash draws back and the gaps in the horn close, the voice sets off through it as in megaphone,
// but the slash comes down before it gets out; the ink runs back and the gaps open again. The gaps have their own
// fillers, which grow out of the lines that are really there.
const css = `
.la-megaphone-off .la-megaphone-off__fx-ink, .la-megaphone-off .la-megaphone-off__fx-gap-1, .la-megaphone-off .la-megaphone-off__fx-gap-2 { opacity: 0; }
.la-megaphone-off:hover .la-megaphone-off__slash, .la-megaphone-off.la-on .la-megaphone-off__slash { animation: la-megaphone-off-slash 1.06s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-gap-1, .la-megaphone-off.la-on .la-megaphone-off__fx-gap-1 { animation: la-megaphone-off-gap-1 1.06s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-gap-2, .la-megaphone-off.la-on .la-megaphone-off__fx-gap-2 { animation: la-megaphone-off-gap-2 1.06s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-ink, .la-megaphone-off.la-on .la-megaphone-off__fx-ink { animation: la-megaphone-off-ink 1.06s both; }
@keyframes la-megaphone-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  18.96% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  52.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  74.53%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-megaphone-off-gap-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  10.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  56.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  68.96%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-megaphone-off-gap-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  2.83% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  64.15% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.42% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  76.51%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@keyframes la-megaphone-off-ink {
  0% { opacity: 1; transform: translate(-19px, 0px); animation-timing-function: linear; }
  21.7% { opacity: 1; transform: translate(-19px, 0px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  50% { opacity: 1; transform: translate(-2px, 0px); animation-timing-function: linear; }
  57.55% { opacity: 1; transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.91%, 100% { opacity: 1; transform: translate(-19px, 0px); }
}
@media (prefers-reduced-motion: reduce) { .la-megaphone-off .la-megaphone-off__slash, .la-megaphone-off .la-megaphone-off__fx-gap-1, .la-megaphone-off .la-megaphone-off__fx-gap-2, .la-megaphone-off .la-megaphone-off__fx-ink { animation: none !important; } }
`

export function MegaphoneOffIcon({ size = 24, animate, className, ...props }: MegaphoneOffIconProps) {
  const id = `la-megaphone-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-megaphone-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-horn`}>
          <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-horn)`}>
        <rect className="la-megaphone-off__fx-ink" x="2.5" y="2" width="19" height="16" fill="currentColor" stroke="none" />
      </g>
      <path d="M11.636 6A13 13 0 0 0 19.4 3.2 1 1 0 0 1 21 4v11.344" />
      <path d="M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1" />
      <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
      <path d="M8 8v6" />
      <path className="la-megaphone-off__fx-gap-1" pathLength={1} d="M6 6h5.636" />
      <path className="la-megaphone-off__fx-gap-1" pathLength={1} d="M8 8V6" />
      <path className="la-megaphone-off__fx-gap-2" pathLength={1} d="M14.378 14.357A13 13 0 0 1 19.4 16.8 1 1 0 0 0 21 16v-.656" />
      <path className="la-megaphone-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default MegaphoneOffIcon
