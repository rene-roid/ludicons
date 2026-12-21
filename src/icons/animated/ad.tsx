import { useId, type SVGProps } from 'react'

export interface AdIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-ad:hover .la-a, .la-ad.la-on .la-a { animation: la-ad-roll .8s both; }
.la-ad:hover .la-d, .la-ad.la-on .la-d { animation: la-ad-roll .8s .26s both; }
@keyframes la-ad-roll {
  0% { transform: none; animation-timing-function: ease-in-out; }
  16% { transform: translateY(1px); animation-timing-function: cubic-bezier(.5,0,1,.7); }
  44% { transform: translateY(-10px); animation-timing-function: step-end; }
  45% { transform: translateY(10px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ad .la-a, .la-ad .la-d { animation: none !important; } }
`

export function AdIcon({ size = 24, animate, className, ...props }: AdIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-ad-clip-${uid}`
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
        <clipPath id={clipId}>
          <rect x="3" y="6" width="18" height="12" />
        </clipPath>
      </defs>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <g clipPath={`url(#${clipId})`}>
        <g className="la-a">
          <path d="M10 13H6" />
          <path d="M10 15v-4a2 2 0 0 0-4 0v4" />
        </g>
        <path className="la-d" d="M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" />
      </g>
    </svg>
  )
}

export default AdIcon
