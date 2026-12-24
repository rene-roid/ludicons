import { type SVGProps, useId } from 'react'

export interface AdIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The next ad comes round: the panel in the frame slides up and out and another one follows it in, solid with
// its letters in white; it stands for a beat, and the first one comes round again.
const css = `
.la-ad .la-ad__fx-next { opacity: 0; }
.la-ad:hover .la-ad__letters, .la-ad.la-on .la-ad__letters { animation: la-ad-letters 1s both; }
.la-ad:hover .la-ad__fx-next, .la-ad.la-on .la-ad__fx-next { animation: la-ad-next 1s both; }
@keyframes la-ad-letters {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: translate(0px, -14px); animation-timing-function: steps(1, end); }
  31% { transform: translate(0px, 14px); animation-timing-function: steps(1, end); }
  58% { transform: translate(0px, 14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-ad-next {
  0% { opacity: 0; transform: translate(0px, 14px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translate(0px, 14px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 58% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86% { opacity: 1; transform: translate(0px, -14px); animation-timing-function: steps(1, end); }
  87%, 100% { opacity: 0; transform: translate(0px, -14px); }
}
@media (prefers-reduced-motion: reduce) { .la-ad .la-ad__letters, .la-ad .la-ad__fx-next { animation: none !important; } }
`

export function AdIcon({ size = 24, animate, className, ...props }: AdIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-ad-frame-${uid}`
  const cutId = `la-ad-cut-${uid}`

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
      className={`la-ad${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <path d="M2.5 5.5h19v13h-19z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cutId}>
          <path d="M2 6h20v12H2z" fill="#fff" stroke="none" />
          <path d="M10 13H6M10 15v-4a2 2 0 0 0-4 0v4M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" stroke="#000" />
        </mask>
      </defs>
      <g clipPath={`url(#${frameId})`}>
        <g className="la-ad__letters">
          <path d="M10 13H6" />
          <path d="M10 15v-4a2 2 0 0 0-4 0v4" />
          <path d="M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" />
        </g>
        <g className="la-ad__fx-next">
          <path className="la-ad__fx-next-in" fill="currentColor" stroke="none" mask={`url(#${cutId})`} d="M2 5h20v14H2z" />
        </g>
      </g>
      <rect x="2" y="5" width="20" height="14" rx="2" />
    </svg>
  )
}

export default AdIcon
