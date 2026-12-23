import type { SVGProps } from 'react'

export interface FishIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blowing bubbles: with a swish of its tail the fish lets a bubble out of its mouth, watches it float up and pop,
// blinks, and blows another one.
const css = `
.la-fish .la-fish__fx-b1, .la-fish .la-fish__fx-b2, .la-fish .la-fish__fx-pop1, .la-fish .la-fish__fx-pop2 { opacity: 0; }
.la-fish .la-fish__fx-b1, .la-fish .la-fish__fx-b2 { transform-box: view-box; transform-origin: 20.2px 4.2px; }
.la-fish .la-fish__tail { transform-box: view-box; transform-origin: 7px 12px; }
.la-fish .la-fish__eye { transform-box: fill-box; transform-origin: center; }
.la-fish:hover .la-fish__fx-b1, .la-fish.la-on .la-fish__fx-b1 { animation: la-fish-fx-b1 1.2s both; }
.la-fish:hover .la-fish__fx-b2, .la-fish.la-on .la-fish__fx-b2 { animation: la-fish-fx-b2 1.2s both; }
.la-fish:hover .la-fish__fx-pop1, .la-fish.la-on .la-fish__fx-pop1 { animation: la-fish-fx-pop1 1.2s steps(1, end) both; }
.la-fish:hover .la-fish__fx-pop2, .la-fish.la-on .la-fish__fx-pop2 { animation: la-fish-fx-pop2 1.2s steps(1, end) both; }
.la-fish:hover .la-fish__tail, .la-fish.la-on .la-fish__tail { animation: la-fish-tail 1.2s both; }
.la-fish:hover .la-fish__look, .la-fish.la-on .la-fish__look { animation: la-fish-look 1.2s both; }
@keyframes la-fish-fx-b1 {
  0% { opacity: 0; transform: translate(1.6px, 5px) scale(.35); animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: translate(1.6px, 5px) scale(.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { opacity: 1; transform: translate(1.3px, 3.6px) scale(.7); animation-timing-function: linear; }
  34% { opacity: 1; transform: translate(0px, 0) scale(1); animation-timing-function: steps(1, end); }
  34.1% { opacity: 0; transform: translate(0px, 0) scale(1); }
  100% { opacity: 0; transform: translate(0px, 0) scale(1); }
}
@keyframes la-fish-fx-b2 {
  0% { opacity: 0; transform: translate(1.6px, 5px) scale(.35); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: translate(1.6px, 5px) scale(.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { opacity: 1; transform: translate(1.3px, 3.6px) scale(.7); animation-timing-function: linear; }
  74% { opacity: 1; transform: translate(0px, 0) scale(1); animation-timing-function: steps(1, end); }
  74.1% { opacity: 0; transform: translate(0px, 0) scale(1); }
  100% { opacity: 0; transform: translate(0px, 0) scale(1); }
}
@keyframes la-fish-fx-pop1 { 0% { opacity: 0; } 34% { opacity: 1; } 41%, 100% { opacity: 0; } }
@keyframes la-fish-fx-pop2 { 0% { opacity: 0; } 74% { opacity: 1; } 81%, 100% { opacity: 0; } }
@keyframes la-fish-tail {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8% { transform: scaleX(0.5); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: scaleX(1.04); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27% { transform: scaleX(0.55); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38% { transform: scaleX(1.03); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  48% { transform: scaleX(0.5); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  58% { transform: scaleX(1.04); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: scaleX(0.6); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  86% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fish-look {
  0% { transform: none; }
  12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: translate(.3px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38% { transform: translate(.3px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { transform: none; }
  52% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { transform: translate(.3px, -1.6px); }
  80% { transform: translate(.3px, -1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-fish .la-fish__fx-b1, .la-fish .la-fish__fx-b2, .la-fish .la-fish__fx-pop1, .la-fish .la-fish__fx-pop2, .la-fish .la-fish__tail, .la-fish .la-fish__look { animation: none !important; } }
`

export function FishIcon({ size = 24, animate, className, ...props }: FishIconProps) {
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
      className={`la-fish${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6" />
      <path className="la-fish__look" d="M18 12v.5" />
      <path d="M16 17.93a9.77 9.77 0 0 1 0-11.86" />
      <path className="la-fish__tail" d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" />
      <path d="M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" />
      <path d="m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" />
      <circle className="la-fish__fx-b1" cx="20.2" cy="4.2" r="2" strokeWidth={1.5} />
      <circle className="la-fish__fx-b2" cx="20.2" cy="4.2" r="2" strokeWidth={1.5} />
      <path className="la-fish__fx-pop1" strokeWidth={1.5} d="M20.4 1.5v.3M17.7 4h.3M20.4 6.5v-.3M22.8 4h.2" />
      <path className="la-fish__fx-pop2" strokeWidth={1.5} d="M20.4 1.5v.3M17.7 4h.3M20.4 6.5v-.3M22.8 4h.2" />
    </svg>
  )
}

export default FishIcon
