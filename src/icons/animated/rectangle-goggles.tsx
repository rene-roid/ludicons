import { useId, type SVGProps } from 'react'

export interface RectangleGogglesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Putting them on: the goggles are pushed up onto the forehead, two eyes look out from underneath and blink, and the
// goggles are pulled down over them again, sinking a touch with the tug. The eyes sit behind the lens: a mask that
// moves with the goggles hides whatever the goggles cover.
const css = `
.la-rectangle-goggles .la-rectangle-goggles__fx-eyes { opacity: 0; transform-box: view-box; transform-origin: 12px 17px; }
.la-rectangle-goggles:hover .la-rectangle-goggles__goggles, .la-rectangle-goggles.la-on .la-rectangle-goggles__goggles { animation: la-rectangle-goggles-wear 1.2s both; }
.la-rectangle-goggles:hover .la-rectangle-goggles__lens, .la-rectangle-goggles.la-on .la-rectangle-goggles__lens { animation: la-rectangle-goggles-wear 1.2s both; }
.la-rectangle-goggles:hover .la-rectangle-goggles__fx-eyes, .la-rectangle-goggles.la-on .la-rectangle-goggles__fx-eyes { animation: la-rectangle-goggles-look 1.2s both; }
@keyframes la-rectangle-goggles-wear {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 60% { transform: translateY(-4.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73%, 78% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@keyframes la-rectangle-goggles-look {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4%, 39% { opacity: 1; transform: none; animation-timing-function: linear; }
  43%, 49% { opacity: 1; transform: scaleY(.32); animation-timing-function: linear; }
  53% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-goggles .la-rectangle-goggles__goggles, .la-rectangle-goggles .la-rectangle-goggles__lens, .la-rectangle-goggles .la-rectangle-goggles__fx-eyes { animation: none !important; } }
`

export function RectangleGogglesIcon({ size = 24, animate, className, ...props }: RectangleGogglesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-rectangle-goggles-skin-${uid}`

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
      className={`la-rectangle-goggles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-rectangle-goggles__lens" fill="black" stroke="black" d="M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-1.6-.8l-1.6-2.13a1 1 0 0 0-1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path className="la-rectangle-goggles__fx-eyes" d="M6.5 16.3v1.4M17.5 16.3v1.4" />
      </g>
      <path className="la-rectangle-goggles__goggles" d="M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-1.6-.8l-1.6-2.13a1 1 0 0 0-1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
    </svg>
  )
}

export default RectangleGogglesIcon
