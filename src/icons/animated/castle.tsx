import type { SVGProps } from 'react'
import { useId } from 'react'

export interface CastleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drop the portcullis: an iron grille falls out of the top of the gate arch, accelerating, and crashes onto the
// threshold; the whole castle is jolted down by the blow. It hangs shut a beat, then is winched back up in
// three ratchet clicks and disappears into the arch. The grille is clipped to the inside of the arch, so it only
// ever shows inside the gateway.
const css = `
.la-castle__keep { transform-box: view-box; transform-origin: 12px 21px; }
.la-castle__fx-grille { opacity: 0; transform: translateY(-6.5px); }
.la-castle:hover .la-castle__keep, .la-castle.la-on .la-castle__keep { animation: la-castle-jolt 1.15s both; }
.la-castle:hover .la-castle__fx-grille, .la-castle.la-on .la-castle__fx-grille { animation: la-castle-drop 1.15s both; }
@keyframes la-castle-drop {
  0% { opacity: 1; transform: translateY(-6.5px); animation-timing-function: cubic-bezier(.55, 0, 1, .55); }
  22%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  58%, 62% { opacity: 1; transform: translateY(-1.8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  70%, 74% { opacity: 1; transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  84% { opacity: 1; transform: translateY(-6.5px); }
  84.1%, 100% { opacity: 0; transform: translateY(-6.5px); }
}
@keyframes la-castle-jolt {
  0%, 21.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { transform: translateY(.7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-castle .la-castle__keep, .la-castle .la-castle__fx-grille { animation: none !important; } }
`

export function CastleIcon({ size = 24, animate, className, ...props }: CastleIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-castle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-gate`}>
          <path d="M10 21v-3a2 2 0 0 1 4 0v3z" />
        </clipPath>
      </defs>
      <g className="la-castle__keep">
        <path d="M10 5V3" />
        <path d="M14 5V3" />
        <path d="M15 21v-3a3 3 0 0 0-6 0v3" />
        <path d="M18 3v8" />
        <path d="M18 5H6" />
        <path d="M22 11H2" />
        <path d="M22 9v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9" />
        <path d="M6 3v8" />
        {/* the portcullis: iron bars and a cross rail, only inside the gateway */}
        <g clipPath={`url(#${id}-gate)`}>
          <path className="la-castle__fx-grille" strokeWidth={1} d="M11 13v8.4M13 13v8.4M9 18.2h6" />
        </g>
      </g>
    </svg>
  )
}

export default CastleIcon
