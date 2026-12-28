import { type SVGProps } from 'react'

export interface WifiCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set up: the cog is wound back a notch and turned on by two, and a signal goes out through the waves one after
// another as in wifi: each narrows and opens out wide again.
const css = `
.la-wifi-cog .la-wifi-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-wifi-cog:hover .la-wifi-cog__cog, .la-wifi-cog.la-on .la-wifi-cog__cog { animation: la-wifi-cog-cog 0.9s both; }
.la-wifi-cog:hover .la-wifi-cog__near, .la-wifi-cog.la-on .la-wifi-cog__near { animation: la-wifi-cog-near 0.9s both; }
.la-wifi-cog:hover .la-wifi-cog__mid, .la-wifi-cog.la-on .la-wifi-cog__mid { animation: la-wifi-cog-mid 0.9s both; }
.la-wifi-cog:hover .la-wifi-cog__far, .la-wifi-cog.la-on .la-wifi-cog__far { animation: la-wifi-cog-far 0.9s both; }
@keyframes la-wifi-cog-cog {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.78%, 62.22% { transform: rotate(90deg); animation-timing-function: steps(1, end); }
  62.33%, 100% { transform: none; }
}
@keyframes la-wifi-cog-near {
  0%, 4% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  21.25% { transform: translateY(1.2px); stroke-dasharray: 0.55 3; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  59.199999999999996%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-cog-mid {
  0%, 17% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.25% { transform: translateY(1.2px); stroke-dasharray: 0.4 3; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  72.19999999999999%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-wifi-cog-far {
  0%, 30% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  47.25% { transform: translateY(1.2px); stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  85.19999999999999%, 100% { transform: none; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-cog .la-wifi-cog__cog, .la-wifi-cog .la-wifi-cog__near, .la-wifi-cog .la-wifi-cog__mid, .la-wifi-cog .la-wifi-cog__far { animation: none !important; } }
`

export function WifiCogIcon({ size = 24, animate, className, ...props }: WifiCogIconProps) {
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
      className={`la-wifi-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-wifi-cog__far" pathLength={1} d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-cog__mid" pathLength={1} d="M5 12.859a10 10 0 0 1 10.18-2.342" />
      <path className="la-wifi-cog__near" pathLength={1} d="M8.5 16.429a5 5 0 0 1 1.998-1.2" />
      <g className="la-wifi-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.228 16.852-.923-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.772 16.852.924-.383" />
        <path d="m20.772 19.148.924.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default WifiCogIcon
