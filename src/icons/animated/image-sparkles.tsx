import { type SVGProps, useId } from 'react'

export interface ImageSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Conjured up: the picture goes blank, the big sparkle flares into a solid star, dives into the empty frame, swells
// and turns there, and bursts: a solid mountain shoots up in its place and the sun pops out over it, while the two
// sparkles come back out in the corner. Then the ink goes and the lines are left.
const css = `
.la-image-sparkles .la-image-sparkles__fx-star, .la-image-sparkles .la-image-sparkles__fx-hill, .la-image-sparkles .la-image-sparkles__fx-sun { opacity: 0; }
.la-image-sparkles .la-image-sparkles__sun, .la-image-sparkles .la-image-sparkles__fx-sun { transform-box: view-box; transform-origin: 9px 9px; }
.la-image-sparkles .la-image-sparkles__big { transform-box: view-box; transform-origin: 20px 6px; }
.la-image-sparkles .la-image-sparkles__small { transform-box: view-box; transform-origin: 14px 3px; }
.la-image-sparkles .la-image-sparkles__fx-star { transform-box: view-box; transform-origin: 0 0; }
.la-image-sparkles:hover .la-image-sparkles__hill, .la-image-sparkles.la-on .la-image-sparkles__hill { animation: la-image-sparkles-hill 1.3s both; }
.la-image-sparkles:hover .la-image-sparkles__sun, .la-image-sparkles.la-on .la-image-sparkles__sun { animation: la-image-sparkles-sun 1.3s both; }
.la-image-sparkles:hover .la-image-sparkles__big, .la-image-sparkles.la-on .la-image-sparkles__big { animation: la-image-sparkles-big 1.3s both; }
.la-image-sparkles:hover .la-image-sparkles__small, .la-image-sparkles.la-on .la-image-sparkles__small { animation: la-image-sparkles-small 1.3s both; }
.la-image-sparkles:hover .la-image-sparkles__fx-star, .la-image-sparkles.la-on .la-image-sparkles__fx-star { animation: la-image-sparkles-show-star 1.3s both; }
.la-image-sparkles:hover .la-image-sparkles__fx-hill, .la-image-sparkles.la-on .la-image-sparkles__fx-hill { animation: la-image-sparkles-show-hill 1.3s both; }
.la-image-sparkles:hover .la-image-sparkles__rise, .la-image-sparkles.la-on .la-image-sparkles__rise { animation: la-image-sparkles-rise 1.3s both; }
.la-image-sparkles:hover .la-image-sparkles__fx-sun, .la-image-sparkles.la-on .la-image-sparkles__fx-sun { animation: la-image-sparkles-show-sun 1.3s both; }
@keyframes la-image-sparkles-hill {
  0% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11.54% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.98; animation-timing-function: steps(1, end); }
  11.62% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  66.15%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-image-sparkles-sun {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.77% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  10.85% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  69.23%, 100% { opacity: 1; transform: none; }
}
@keyframes la-image-sparkles-big {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  4.62% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: scale(0) rotate(-90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.85%, 100% { opacity: 1; transform: none; }
}
@keyframes la-image-sparkles-small {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.46%, 66.15% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.23%, 100% { transform: none; }
}
@keyframes la-image-sparkles-show-star {
  0% { opacity: 0; transform: translate(20px, 6px) scale(.45); animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; transform: translate(20px, 6px) scale(.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.08% { opacity: 1; transform: translate(11.8px, 12.500px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.46% { opacity: 1; transform: translate(11.8px, 12.500px) rotate(90deg) scale(1.12); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  45.38% { opacity: 1; transform: translate(11.8px, 12.500px) rotate(110deg) scale(.1); animation-timing-function: steps(1, end); }
  45.46%, 100% { opacity: 0; transform: translate(20px, 6px) scale(.45); }
}
@keyframes la-image-sparkles-show-hill {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.08% { opacity: 1; animation-timing-function: steps(1, end); }
  75.38% { opacity: 1; animation-timing-function: linear; }
  86.15%, 100% { opacity: 0; }
}
@keyframes la-image-sparkles-rise {
  0%, 43.08% { transform: translateY(12px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.92%, 100% { transform: none; }
}
@keyframes la-image-sparkles-show-sun {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.54%, 75.38% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.15%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-sparkles .la-image-sparkles__hill, .la-image-sparkles .la-image-sparkles__sun, .la-image-sparkles .la-image-sparkles__big, .la-image-sparkles .la-image-sparkles__small, .la-image-sparkles .la-image-sparkles__fx-star, .la-image-sparkles .la-image-sparkles__fx-hill, .la-image-sparkles .la-image-sparkles__rise, .la-image-sparkles .la-image-sparkles__fx-sun { animation: none !important; } }
`

export function ImageSparklesIcon({ size = 24, animate, className, ...props }: ImageSparklesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-image-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-image-sparkles-frame-${uid}`}><rect x="3" y="3" width="18" height="18" rx="2" /></clipPath>
      </defs>
      <path className="la-image-sparkles__small" d="M13 3h2" />
      <path className="la-image-sparkles__small" d="M14 2v2" />
      <path className="la-image-sparkles__big" d="M18 6h4" />
      <path className="la-image-sparkles__big" d="M20 4v4" />
      <path d="M21 11.873V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path className="la-image-sparkles__hill" pathLength={1} d="m6 21 9.086-9.086a2 2 0 0 1 2.828 0L21 15" />
      <circle className="la-image-sparkles__sun" cx="9" cy="9" r="2" />
      <g clipPath={`url(#la-image-sparkles-frame-${uid})`}><g className="la-image-sparkles__rise"><path className="la-image-sparkles__fx-hill" fill="currentColor" d="M6 21l9.086-9.086a2 2 0 0 1 2.828 0L21 15v4a2 2 0 0 1-2 2z" /></g></g>
      <circle className="la-image-sparkles__fx-sun" cx="9" cy="9" r="3" fill="currentColor" stroke="none" />
      <path className="la-image-sparkles__fx-star" fill="currentColor" stroke="none" d="M0 -6.6Q1.06 -1.06 6.6 0Q1.06 1.06 0 6.6Q-1.06 1.06 -6.6 0Q-1.06 -1.06 0 -6.6z" />
    </svg>
  )
}

export default ImageSparklesIcon
