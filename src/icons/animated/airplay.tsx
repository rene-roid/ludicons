import type { SVGProps } from 'react'

export interface AirplayIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The triangle (the device) crouches, then fires its stream up into the screen, which catches it with a
// pulse; the triangle drops back into its slot and squashes as it lands. Nothing crosses the frame edge
// and both ends of the play are the static icon, so the site's loop is seamless.
const css = `
.la-airplay .la-airplay__screen { transform-box: view-box; transform-origin: 12px 10px; }
.la-airplay .la-airplay__tri { transform-box: fill-box; transform-origin: 50% 100%; }
.la-airplay:hover .la-airplay__tri, .la-airplay.la-on .la-airplay__tri { animation: la-airplay-cast 1s both; }
.la-airplay:hover .la-airplay__screen, .la-airplay.la-on .la-airplay__screen { animation: la-airplay-receive 1s ease-in-out both; }
@keyframes la-airplay-cast {
  0%   { transform: none; animation-timing-function: ease-in-out; }
  14%  { transform: translateY(.8px) scale(1.12, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%  { transform: translateY(-4px) scale(.88, 1.12); animation-timing-function: ease-out; }
  42%  { transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%  { transform: translateY(.3px) scale(1.1, .86); animation-timing-function: ease-out; }
  72%  { transform: translateY(-1px) scale(.97, 1.03); animation-timing-function: ease-in; }
  84%  { transform: scale(1.02, .98); }
  100% { transform: none; }
}
@keyframes la-airplay-receive {
  0%, 26%, 100% { transform: none; }
  36% { transform: scale(1.06); }
  48% { transform: scale(.98); }
  60% { transform: scale(1.015); }
  72% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-airplay .la-airplay__screen, .la-airplay .la-airplay__tri { animation: none !important; } }
`

export function AirplayIcon({ size = 24, animate, className, ...props }: AirplayIconProps) {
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
      className={`la-airplay${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-airplay__screen" d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" />
      <path className="la-airplay__tri" d="m12 15 5 6H7Z" />
    </svg>
  )
}

export default AirplayIcon
