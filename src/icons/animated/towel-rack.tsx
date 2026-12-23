import { useId, type SVGProps } from 'react'

export interface TowelRackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh out of the shower: the dry towel is whisked up off the front of the rail, a soaking wet one drops down in its
// place, dark with water, and it dries out from top to bottom.
const css = `
.la-towel-rack .la-towel-rack__fx-back { opacity: 0; }
.la-towel-rack .la-towel-rack__fx-behind { opacity: 0; }
.la-towel-rack .la-towel-rack__fx-hem { opacity: 0; }
.la-towel-rack .la-towel-rack__fx-wet { opacity: 0; }
.la-towel-rack:hover .la-towel-rack__towel, .la-towel-rack.la-on .la-towel-rack__towel { animation: la-towel-rack-towel 1.2s both; }
.la-towel-rack:hover .la-towel-rack__fx-back, .la-towel-rack.la-on .la-towel-rack__fx-back { animation: la-towel-rack-back 1.2s both; }
.la-towel-rack:hover .la-towel-rack__fx-behind, .la-towel-rack.la-on .la-towel-rack__fx-behind { animation: la-towel-rack-behind 1.2s both; }
.la-towel-rack:hover .la-towel-rack__fx-hem, .la-towel-rack.la-on .la-towel-rack__fx-hem { animation: la-towel-rack-hem 1.2s both; }
.la-towel-rack:hover .la-towel-rack__fx-wet, .la-towel-rack.la-on .la-towel-rack__fx-wet { animation: la-towel-rack-wet 1.2s both; }
@keyframes la-towel-rack-towel {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  44.17% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-towel-rack-back {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  44.17% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-towel-rack-behind {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.58% { opacity: 1; animation-timing-function: steps(1, end); }
  41.67% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-towel-rack-hem {
  0% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: linear; }
  4.92% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.17% { opacity: 1; transform: translate(0px, -12.5px); animation-timing-function: linear; }
  27.5% { opacity: 1; transform: translate(0px, -12.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.17% { opacity: 0; transform: translate(0px, 0px); animation-timing-function: linear; }
  100% { opacity: 0; transform: translate(0px, 0px); }
}
@keyframes la-towel-rack-wet {
  0% { opacity: 0; transform: translate(0px, -14px); animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.17% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  55% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { opacity: 1; transform: translate(3px, 18px); animation-timing-function: steps(1, end); }
  94.25% { opacity: 0; transform: translate(3px, 18px); }
  100% { opacity: 0; transform: translate(3px, 18px); }
}
@media (prefers-reduced-motion: reduce) { .la-towel-rack .la-towel-rack__towel, .la-towel-rack .la-towel-rack__fx-back, .la-towel-rack .la-towel-rack__fx-behind, .la-towel-rack .la-towel-rack__fx-hem, .la-towel-rack .la-towel-rack__fx-wet { animation: none !important; } }
`

export function TowelRackIcon({ size = 24, animate, className, ...props }: TowelRackIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-towel-rack-clip-${uid}`
  const frontId = `la-towel-rack-front-${uid}`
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
      className={`la-towel-rack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}><path d="M0 5.5H24V24H0z" /></clipPath>
        <clipPath id={frontId}><path d="M9 4H20V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z" /></clipPath>
      </defs>
      <path d="M22 7h-2" />
      <path d="M9 7H2" />
      <path className="la-towel-rack__towel" d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V5.5a1 1 0 0 0-5 0V17a1 1 0 0 0 1 1h4" />
      {/* the same towel in two pieces, so its front can be pulled up and dropped again, and the water in it */}
      <path className="la-towel-rack__fx-behind" d="M9 18h5a1 1 0 0 0 1-1V9" />
      <path className="la-towel-rack__fx-back" d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5M9 5.5a1 1 0 0 0-5 0V17a1 1 0 0 0 1 1h4" />
      <g clipPath={`url(#${clipId})`}><path className="la-towel-rack__fx-hem" d="M20-8V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V-8" /></g>
      <g clipPath={`url(#${frontId})`}><path className="la-towel-rack__fx-wet" fill="currentColor" stroke="none" d="M0 3.5q1.5-1.4 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0V21H0z" /></g>
    </svg>
  )
}

export default TowelRackIcon
