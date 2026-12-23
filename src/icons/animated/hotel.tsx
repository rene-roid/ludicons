import type { SVGProps } from 'react'

export interface HotelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Checking in: the rooms are dark, the two glass doors glide wide open under the awning to let the guests in and slide
// shut behind them, and then the room lights come on one by one, here and there across the floors.
const css = `
.la-hotel:hover .la-hotel__door-left, .la-hotel.la-on .la-hotel__door-left { animation: la-hotel-door-left 1.15s both; }
.la-hotel:hover .la-hotel__door-right, .la-hotel.la-on .la-hotel__door-right { animation: la-hotel-door-right 1.15s both; }
.la-hotel:hover .la-hotel__r1, .la-hotel.la-on .la-hotel__r1 { animation: la-hotel-r1 1.15s steps(1, end) both; }
.la-hotel:hover .la-hotel__r2, .la-hotel.la-on .la-hotel__r2 { animation: la-hotel-r2 1.15s steps(1, end) both; }
.la-hotel:hover .la-hotel__r3, .la-hotel.la-on .la-hotel__r3 { animation: la-hotel-r3 1.15s steps(1, end) both; }
.la-hotel:hover .la-hotel__r4, .la-hotel.la-on .la-hotel__r4 { animation: la-hotel-r4 1.15s steps(1, end) both; }
.la-hotel:hover .la-hotel__r5, .la-hotel.la-on .la-hotel__r5 { animation: la-hotel-r5 1.15s steps(1, end) both; }
.la-hotel:hover .la-hotel__r6, .la-hotel.la-on .la-hotel__r6 { animation: la-hotel-r6 1.15s steps(1, end) both; }
@keyframes la-hotel-door-left {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 32% { transform: translateX(-2.7px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-hotel-door-right {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 32% { transform: translateX(2.7px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-hotel-r1 {
  0% { opacity: 1; }
  6% { opacity: 0; }
  46%, 100% { opacity: 1; }
}
@keyframes la-hotel-r2 {
  0% { opacity: 1; }
  6% { opacity: 0; }
  54%, 100% { opacity: 1; }
}
@keyframes la-hotel-r3 {
  0% { opacity: 1; }
  6% { opacity: 0; }
  62%, 100% { opacity: 1; }
}
@keyframes la-hotel-r4 {
  0% { opacity: 1; }
  6% { opacity: 0; }
  70%, 100% { opacity: 1; }
}
@keyframes la-hotel-r5 {
  0% { opacity: 1; }
  6% { opacity: 0; }
  78%, 100% { opacity: 1; }
}
@keyframes la-hotel-r6 {
  0% { opacity: 1; }
  6% { opacity: 0; }
  86%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-hotel .la-hotel__door-left, .la-hotel .la-hotel__door-right, .la-hotel .la-hotel__r1, .la-hotel .la-hotel__r2, .la-hotel .la-hotel__r3, .la-hotel .la-hotel__r4, .la-hotel .la-hotel__r5, .la-hotel .la-hotel__r6 { animation: none !important; } }
`

export function HotelIcon({ size = 24, animate, className, ...props }: HotelIconProps) {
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
      className={`la-hotel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-hotel__door-left" d="M10 22v-6.57" />
      <path className="la-hotel__r3" d="M12 11h.01" />
      <path className="la-hotel__r6" d="M12 7h.01" />
      <path className="la-hotel__door-right" d="M14 15.43V22" />
      <path d="M15 16a5 5 0 0 0-6 0" />
      <path className="la-hotel__r5" d="M16 11h.01" />
      <path className="la-hotel__r2" d="M16 7h.01" />
      <path className="la-hotel__r1" d="M8 11h.01" />
      <path className="la-hotel__r4" d="M8 7h.01" />
      <rect x="4" y="2" width="16" height="20" rx="2" />
    </svg>
  )
}

export default HotelIcon
