import type { SVGProps } from 'react'

export interface ChevronsDownIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Onward: the pair winds back, then glides forward one place like a conveyor: the lead chevron runs on down and only fades once it nears the edge; the
// rear one steps up into its place, and a new one (a prop) slides in from further back to take the rear place.
// The chevrons are 7u apart, so after the step the picture is the static icon again; on the last frame each path hands
// back to its own place and the prop goes, which looks identical. The three move as one rigid belt (sampled every 2%,
// linear between); the new one waits 4u back, out of sight, fades in only once the rear one is 5.5u ahead of it and
// then rides 7u behind it, so no two chevrons ever come close enough to double up.
const css = `
.la-chevrons-down__fx-next { opacity: 0; }
.la-chevrons-down:hover .la-chevrons-down__front, .la-chevrons-down.la-on .la-chevrons-down__front { animation: la-chevrons-down-front 1.1s linear both; }
.la-chevrons-down:hover .la-chevrons-down__rear, .la-chevrons-down.la-on .la-chevrons-down__rear { animation: la-chevrons-down-rear 1.1s linear both; }
.la-chevrons-down:hover .la-chevrons-down__fx-next, .la-chevrons-down.la-on .la-chevrons-down__fx-next { animation: la-chevrons-down-next 1.1s linear both; }
@keyframes la-chevrons-down-front {
  0% { transform: none; opacity: 1; }
  2% { transform: translateY(-0.06px); opacity: 1; }
  4% { transform: translateY(-0.26px); opacity: 1; }
  6% { transform: translateY(-0.59px); opacity: 1; }
  8% { transform: translateY(-1px); opacity: 1; }
  10% { transform: translateY(-1.41px); opacity: 1; }
  12% { transform: translateY(-1.74px); opacity: 1; }
  14% { transform: translateY(-1.94px); opacity: 1; }
  16% { transform: translateY(-2px); opacity: 1; }
  18% { transform: translateY(-1.98px); opacity: 1; }
  20% { transform: translateY(-1.91px); opacity: 1; }
  22% { transform: translateY(-1.8px); opacity: 1; }
  24% { transform: translateY(-1.64px); opacity: 1; }
  26% { transform: translateY(-1.43px); opacity: 1; }
  28% { transform: translateY(-1.16px); opacity: 1; }
  30% { transform: translateY(-0.83px); opacity: 1; }
  32% { transform: translateY(-0.45px); opacity: 1; }
  34% { transform: translateY(-0.01px); opacity: 1; }
  36% { transform: translateY(0.49px); opacity: 1; }
  38% { transform: translateY(1.03px); opacity: 1; }
  40% { transform: translateY(1.6px); opacity: 1; }
  42% { transform: translateY(2.2px); opacity: 1; }
  44% { transform: translateY(2.8px); opacity: 1; }
  46% { transform: translateY(3.4px); opacity: 0.73; }
  48% { transform: translateY(3.97px); opacity: 0.35; }
  50% { transform: translateY(4.5px); opacity: 0; animation-timing-function: steps(1, end); }
  50.1%, 99.9% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 1; }
}
@keyframes la-chevrons-down-rear {
  0% { transform: none; }
  2% { transform: translateY(-0.06px); }
  4% { transform: translateY(-0.26px); }
  6% { transform: translateY(-0.59px); }
  8% { transform: translateY(-1px); }
  10% { transform: translateY(-1.41px); }
  12% { transform: translateY(-1.74px); }
  14% { transform: translateY(-1.94px); }
  16% { transform: translateY(-2px); }
  18% { transform: translateY(-1.98px); }
  20% { transform: translateY(-1.91px); }
  22% { transform: translateY(-1.8px); }
  24% { transform: translateY(-1.64px); }
  26% { transform: translateY(-1.43px); }
  28% { transform: translateY(-1.16px); }
  30% { transform: translateY(-0.83px); }
  32% { transform: translateY(-0.45px); }
  34% { transform: translateY(-0.01px); }
  36% { transform: translateY(0.49px); }
  38% { transform: translateY(1.03px); }
  40% { transform: translateY(1.6px); }
  42% { transform: translateY(2.2px); }
  44% { transform: translateY(2.8px); }
  46% { transform: translateY(3.4px); }
  48% { transform: translateY(3.97px); }
  50% { transform: translateY(4.51px); }
  52% { transform: translateY(5.01px); }
  54% { transform: translateY(5.45px); }
  56% { transform: translateY(5.83px); }
  58% { transform: translateY(6.16px); }
  60% { transform: translateY(6.43px); }
  62% { transform: translateY(6.64px); }
  64% { transform: translateY(6.8px); }
  66% { transform: translateY(6.91px); }
  68% { transform: translateY(6.98px); }
  70% { transform: translateY(7px); }
  70%, 99.9% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-chevrons-down-next {
  0% { transform: translateY(-4px); opacity: 0; }
  2% { transform: translateY(-4px); opacity: 0; }
  4% { transform: translateY(-4px); opacity: 0; }
  6% { transform: translateY(-4px); opacity: 0; }
  8% { transform: translateY(-4px); opacity: 0; }
  10% { transform: translateY(-4px); opacity: 0; }
  12% { transform: translateY(-4px); opacity: 0; }
  14% { transform: translateY(-4px); opacity: 0; }
  16% { transform: translateY(-4px); opacity: 0; }
  18% { transform: translateY(-4px); opacity: 0; }
  20% { transform: translateY(-4px); opacity: 0; }
  22% { transform: translateY(-4px); opacity: 0; }
  24% { transform: translateY(-4px); opacity: 0; }
  26% { transform: translateY(-4px); opacity: 0; }
  28% { transform: translateY(-4px); opacity: 0; }
  30% { transform: translateY(-4px); opacity: 0; }
  32% { transform: translateY(-4px); opacity: 0; }
  34% { transform: translateY(-4px); opacity: 0; }
  36% { transform: translateY(-4px); opacity: 0; }
  38% { transform: translateY(-4px); opacity: 0; }
  40% { transform: translateY(-4px); opacity: 0.05; }
  42% { transform: translateY(-4px); opacity: 0.35; }
  44% { transform: translateY(-4px); opacity: 0.65; }
  46% { transform: translateY(-3.6px); opacity: 0.95; }
  48% { transform: translateY(-3.03px); opacity: 1; }
  50% { transform: translateY(-2.49px); opacity: 1; }
  52% { transform: translateY(-1.99px); opacity: 1; }
  54% { transform: translateY(-1.55px); opacity: 1; }
  56% { transform: translateY(-1.17px); opacity: 1; }
  58% { transform: translateY(-0.84px); opacity: 1; }
  60% { transform: translateY(-0.57px); opacity: 1; }
  62% { transform: translateY(-0.36px); opacity: 1; }
  64% { transform: translateY(-0.2px); opacity: 1; }
  66% { transform: translateY(-0.09px); opacity: 1; }
  68% { transform: translateY(-0.02px); opacity: 1; }
  70% { transform: none; opacity: 1; }
  70%, 99.9% { transform: none; opacity: 1; animation-timing-function: steps(1, end); }
  100% { transform: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-down .la-chevrons-down__front, .la-chevrons-down .la-chevrons-down__rear, .la-chevrons-down .la-chevrons-down__fx-next { animation: none !important; } }
`

export function ChevronsDownIcon({ size = 24, animate, className, ...props }: ChevronsDownIconProps) {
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
      className={`la-chevrons-down${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-down__rear" d="m7 6 5 5 5-5" />
      <path className="la-chevrons-down__front" d="m7 13 5 5 5-5" />
      {/* the chevron that joins at the back: only exists while the pair steps forward */}
      <path className="la-chevrons-down__fx-next" d="m7 6 5 5 5-5" />
    </svg>
  )
}

export default ChevronsDownIcon
