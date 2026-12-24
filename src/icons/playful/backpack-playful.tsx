import { useId, type SVGProps } from 'react'

export interface BackpackPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A stowaway: the whole front of the pack is unzipped from the top down, and in the dark inside two big eyes open, look one
// way, look the other and blink twice before the pack is zipped up again.
const css = `
.la-backpack-playful .la-backpack-playful__fx-dark, .la-backpack-playful .la-backpack-playful__fx-lids { opacity: 0; }
.la-backpack-playful .la-backpack-playful__fx-lids { transform-box: view-box; transform-origin: 12px 14px; }
.la-backpack-playful:hover .la-backpack-playful__fx-dark, .la-backpack-playful.la-on .la-backpack-playful__fx-dark { animation: la-backpack-playful-dark 1.5s both; }
.la-backpack-playful:hover .la-backpack-playful__eyes, .la-backpack-playful.la-on .la-backpack-playful__eyes { animation: la-backpack-playful-eyes 1.5s both; }
.la-backpack-playful:hover .la-backpack-playful__fx-lids, .la-backpack-playful.la-on .la-backpack-playful__fx-lids { animation: la-backpack-playful-lids 1.5s both; }
.la-backpack-playful:hover .la-backpack-playful__front, .la-backpack-playful.la-on .la-backpack-playful__front { animation: la-backpack-playful-front 1.5s both; }
@keyframes la-backpack-playful-dark {
  0% { opacity: 1; transform: translateY(-17px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  18% { opacity: 1; transform: translateY(0px); animation-timing-function: linear; }
  80% { opacity: 1; transform: translateY(0px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  94% { opacity: 1; transform: translateY(-17px); }
  100% { opacity: 1; transform: translateY(-17px); }
}
@keyframes la-backpack-playful-eyes {
  0% { transform: none; animation-timing-function: linear; }
  32% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  38% { transform: translateX(-1.8px); animation-timing-function: linear; }
  47% { transform: translateX(-1.8px); animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  54% { transform: translateX(1.8px); animation-timing-function: linear; }
  62% { transform: translateX(1.8px); animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-backpack-playful-lids {
  0% { opacity: 0; transform: scaleY(.15); animation-timing-function: steps(1, end); }
  21% { opacity: 1; transform: scaleY(0.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { opacity: 1; transform: scaleY(1); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: scaleY(0.18); animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: scaleY(1); animation-timing-function: steps(1, end); }
  76% { opacity: 1; transform: scaleY(0.18); animation-timing-function: steps(1, end); }
  80% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-backpack-playful-front {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18% { opacity: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-backpack-playful .la-backpack-playful__fx-dark, .la-backpack-playful .la-backpack-playful__eyes, .la-backpack-playful .la-backpack-playful__fx-lids, .la-backpack-playful .la-backpack-playful__front { animation: none !important; } }
`

export function BackpackPlayfulIcon({ size = 24, animate, className, ...props }: BackpackPlayfulIconProps) {
  const id = `la-backpack-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-backpack-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dark`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
          <g className="la-backpack-playful__eyes">
            <g className="la-backpack-playful__fx-lids" fill="#000" stroke="none">
              <ellipse cx="9.2" cy="14" rx="1.8" ry="2.3" />
              <ellipse cx="14.8" cy="14" rx="1.8" ry="2.3" />
            </g>
          </g>
        </mask>
      </defs>
      <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path className="la-backpack-playful__front" d="M8 10h8" />
      <path className="la-backpack-playful__front" d="M8 18h8" />
      <path className="la-backpack-playful__front" d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" />
      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      {/* the dark inside of the pack, with two eyes in it */}
      <g mask={`url(#${id}-dark)`}>
        <path className="la-backpack-playful__fx-dark" fill="currentColor" stroke="none" d="M4 5h16v18H4z" />
      </g>
    </svg>
  )
}

export default BackpackPlayfulIcon
