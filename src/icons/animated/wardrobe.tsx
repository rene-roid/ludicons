import { type SVGProps, useId } from 'react'

export interface WardrobeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two doors open wide, all the way back to the sides, on a shirt and a dress hanging inside, stand open for
// a beat and close again.
const css = `
.la-wardrobe .la-wardrobe__fx-rack, .la-wardrobe .la-wardrobe__fx-right { opacity: 0; }
.la-wardrobe .la-wardrobe__fx-rack-gap { transform-box: view-box; transform-origin: 12px 12px; }
.la-wardrobe:hover .la-wardrobe__left, .la-wardrobe.la-on .la-wardrobe__left { animation: la-wardrobe-left 1s both; }
.la-wardrobe:hover .la-wardrobe__fx-right, .la-wardrobe.la-on .la-wardrobe__fx-right { animation: la-wardrobe-right 1s both; }
.la-wardrobe:hover .la-wardrobe__knob-left, .la-wardrobe.la-on .la-wardrobe__knob-left { animation: la-wardrobe-knob-left 1s both; }
.la-wardrobe:hover .la-wardrobe__knob-right, .la-wardrobe.la-on .la-wardrobe__knob-right { animation: la-wardrobe-knob-right 1s both; }
.la-wardrobe:hover .la-wardrobe__fx-rack, .la-wardrobe.la-on .la-wardrobe__fx-rack { animation: la-wardrobe-rack 1s both; }
.la-wardrobe:hover .la-wardrobe__fx-rack-gap, .la-wardrobe.la-on .la-wardrobe__fx-rack-gap { animation: la-wardrobe-gap 1s both; }
@keyframes la-wardrobe-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30%, 65% { transform: translate(-8px, 0px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  86%, 100% { transform: none; }
}
@keyframes la-wardrobe-right {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30%, 65% { transform: translate(8px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  86% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  87%, 100% { transform: none; opacity: 0; }
}
@keyframes la-wardrobe-knob-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30%, 65% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  86%, 100% { transform: none; }
}
@keyframes la-wardrobe-knob-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30%, 65% { transform: translate(4px, 0px); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  86%, 100% { transform: none; }
}
@keyframes la-wardrobe-rack {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.5% { opacity: 1; animation-timing-function: steps(1, end); }
  86.5%, 100% { opacity: 0; }
}
@keyframes la-wardrobe-gap {
  0% { transform: scaleX(0); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30%, 65% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  86%, 100% { transform: scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-wardrobe .la-wardrobe__left, .la-wardrobe .la-wardrobe__fx-right, .la-wardrobe .la-wardrobe__knob-left, .la-wardrobe .la-wardrobe__knob-right, .la-wardrobe .la-wardrobe__fx-rack, .la-wardrobe .la-wardrobe__fx-rack-gap { animation: none !important; } }
`

export function WardrobeIcon({ size = 24, animate, className, ...props }: WardrobeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-wardrobe-gap-${uid}`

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
      className={`la-wardrobe${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={gapId}>
          <path className="la-wardrobe__fx-rack-gap" d="M4 2h16v14H4z" />
        </clipPath>
      </defs>
      <g className="la-wardrobe__fx-rack" clipPath={`url(#${gapId})`}>
        <path className="la-wardrobe__fx-rack-in" d="M8.6 3v2M15.4 3v2" />
        <path className="la-wardrobe__fx-rack-in" fill="currentColor" strokeWidth={.8} d="M7.6 5h2l1.9 1.5-.9 1.9-.6-.3v4.5H7.2V8.1l-.6.3-.9-1.9zM14.5 5h1.8l.3 2.9 1.5 5.5h-5.4l1.5-5.5z" />
      </g>
      <path className="la-wardrobe__left" d="M12 2v14" />
      <path className="la-wardrobe__fx-right" d="M12 2v14" />
      <path className="la-wardrobe__knob-right" d="M16 9h.01" />
      <path d="M20 16H4" />
      <path d="M20 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" />
      <path d="M4 20h16" />
      <path className="la-wardrobe__knob-left" d="M8 9h.01" />
    </svg>
  )
}

export default WardrobeIcon
