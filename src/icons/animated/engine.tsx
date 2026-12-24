import { type SVGProps, useId } from 'react'

export interface EngineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Running: the block closes in until it is solid with three pistons showing light inside it, which pump twice up and
// down in turn, and it opens up to an outline again.
const css = `
.la-engine .la-engine__fx-ink { opacity: 0; }
.la-engine:hover .la-engine__rim, .la-engine.la-on .la-engine__rim { animation: la-engine-rim 1.1s both; }
.la-engine:hover .la-engine__fx-ink, .la-engine.la-on .la-engine__fx-ink { animation: la-engine-fx-ink 1.1s both; }
.la-engine:hover .la-engine__outer, .la-engine.la-on .la-engine__outer { animation: la-engine-outer 1.1s both; }
.la-engine:hover .la-engine__inner, .la-engine.la-on .la-engine__inner { animation: la-engine-inner 1.1s both; }
@keyframes la-engine-rim {
  0% { stroke-width: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 70.91% { stroke-width: 13px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { stroke-width: 0; }
}
@keyframes la-engine-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.18%, 100% { opacity: 0; }
}
@keyframes la-engine-outer {
  0%, 14.55% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.91% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  76.36%, 100% { transform: none; }
}
@keyframes la-engine-inner {
  0%, 14.55% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: translateY(-2.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.45% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60.91% { transform: translateY(-2.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  76.36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-engine .la-engine__rim, .la-engine .la-engine__fx-ink, .la-engine .la-engine__outer, .la-engine .la-engine__inner { animation: none !important; } }
`

export function EngineIcon({ size = 24, animate, className, ...props }: EngineIconProps) {
  const id = `la-engine-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-engine${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bores`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-engine__outer" d="M7.4 10.3a.5.5 0 0 1 .5-.5h1.8a.5.5 0 0 1 .5.5v2.3a.5.5 0 0 1-.5.5h-.3v1.6h-1.2v-1.6h-.3a.5.5 0 0 1-.5-.5z" />
            <path className="la-engine__inner" d="M10.8 12.6a.5.5 0 0 1 .5-.5h1.8a.5.5 0 0 1 .5.5v2.3a.5.5 0 0 1-.5.5h-.3v1.6h-1.2v-1.6h-.3a.5.5 0 0 1-.5-.5z" />
            <path className="la-engine__outer" d="M14.2 10.3a.5.5 0 0 1 .5-.5h1.8a.5.5 0 0 1 .5.5v2.3a.5.5 0 0 1-.5.5h-.3v1.6h-1.2v-1.6h-.3a.5.5 0 0 1-.5-.5z" />
          </g>
        </mask>
        <mask id={`${id}-rim`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-engine__rim" fill="#000" stroke="#fff" strokeWidth={0} d="M6 16a2 2 0 0 0 2 2h1a2 2 0 0 1 1.6.8l.3.4a2 2 0 0 0 1.6.8h2.264a2 2 0 0 0 1.789-1.106l1.67-3.341a1 1 0 0 1 .895-.553H21a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 7h-4a1 1 0 0 0-.8.4l-.9 1.2a1 1 0 0 1-.8.4H7a1 1 0 0 0-1 1z" />
        </mask>
      </defs>
      <path d="M10 3h6" />
      <path d="M13 3v4" />
      <path d="M2 10v6" />
      <path d="M2 13h4" />
      <path d="M6 16a2 2 0 0 0 2 2h1a2 2 0 0 1 1.6.8l.3.4a2 2 0 0 0 1.6.8h2.264a2 2 0 0 0 1.789-1.106l1.67-3.341a1 1 0 0 1 .895-.553H21a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 7h-4a1 1 0 0 0-.8.4l-.9 1.2a1 1 0 0 1-.8.4H7a1 1 0 0 0-1 1z" />
      <g mask={`url(#${id}-bores)`}>
        <path className="la-engine__fx-ink" fill="currentColor" stroke="none" mask={`url(#${id}-rim)`} d="M6 16a2 2 0 0 0 2 2h1a2 2 0 0 1 1.6.8l.3.4a2 2 0 0 0 1.6.8h2.264a2 2 0 0 0 1.789-1.106l1.67-3.341a1 1 0 0 1 .895-.553H21a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 7h-4a1 1 0 0 0-.8.4l-.9 1.2a1 1 0 0 1-.8.4H7a1 1 0 0 0-1 1z" />
      </g>
    </svg>
  )
}

export default EngineIcon
