import { type SVGProps } from 'react'

export interface WifiCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Set up: the cog is wound back a notch and turned on by two, and the signal swells the waves bold one after another
// as in wifi, and thins out again.
const css = `
.la-wifi-cog .la-wifi-cog__near, .la-wifi-cog .la-wifi-cog__mid, .la-wifi-cog .la-wifi-cog__far { transform-box: view-box; transform-origin: 12px 20px; }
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
  0%, 3.33% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  31.11%, 38.89% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.22%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-cog-mid {
  0%, 14.44% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  42.22%, 50% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.33%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-wifi-cog-far {
  0%, 25.56% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78% { transform: scale(.86); stroke-width: 2.4px; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  53.33%, 61.11% { transform: none; stroke-width: 3.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; stroke-width: 2px; }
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
      <path className="la-wifi-cog__far" d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-cog__mid" d="M5 12.859a10 10 0 0 1 10.18-2.342" />
      <path className="la-wifi-cog__near" d="M8.5 16.429a5 5 0 0 1 1.998-1.2" />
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
