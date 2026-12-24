import { type SVGProps, useId } from 'react'

export interface TreePinePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Christmas Eve: the tree goes dark, a star pops onto its top and the fairy lights are switched on, twinkling in
// two sets that take turns, then all of them shine together before the decorations come down.
const css = `
.la-tree-pine-playful .la-tree-pine-playful__fx-dark { opacity: 0; }
.la-tree-pine-playful .la-tree-pine-playful__fx-lights-a { opacity: 0; }
.la-tree-pine-playful .la-tree-pine-playful__fx-lights-b { opacity: 0; }
.la-tree-pine-playful .la-tree-pine-playful__fx-tip { opacity: 0; transform-box: view-box; transform-origin: 12px 3.8px; }
.la-tree-pine-playful .la-tree-pine-playful__fx-star { opacity: 0; transform-box: view-box; transform-origin: 12px 3.8px; }
.la-tree-pine-playful .la-tree-pine-playful__fx-night { opacity: 0; }
.la-tree-pine-playful:hover .la-tree-pine-playful__fx-night, .la-tree-pine-playful.la-on .la-tree-pine-playful__fx-night { animation: la-tree-pine-playful-fx-night 1.32s both; }
.la-tree-pine-playful:hover .la-tree-pine-playful__fx-dark, .la-tree-pine-playful.la-on .la-tree-pine-playful__fx-dark { animation: la-tree-pine-playful-fx-dark 1.32s both; }
.la-tree-pine-playful:hover .la-tree-pine-playful__fx-lights-a, .la-tree-pine-playful.la-on .la-tree-pine-playful__fx-lights-a { animation: la-tree-pine-playful-fx-lights-a 1.32s both; }
.la-tree-pine-playful:hover .la-tree-pine-playful__fx-lights-b, .la-tree-pine-playful.la-on .la-tree-pine-playful__fx-lights-b { animation: la-tree-pine-playful-fx-lights-b 1.32s both; }
.la-tree-pine-playful:hover .la-tree-pine-playful__fx-tip, .la-tree-pine-playful.la-on .la-tree-pine-playful__fx-tip { animation: la-tree-pine-playful-fx-tip 1.32s both; }
.la-tree-pine-playful:hover .la-tree-pine-playful__fx-star, .la-tree-pine-playful.la-on .la-tree-pine-playful__fx-star { animation: la-tree-pine-playful-fx-star 1.32s both; }
@keyframes la-tree-pine-playful-fx-dark {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.55%, 98% { opacity: 1; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; }
}
@keyframes la-tree-pine-playful-fx-lights-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  21.97% { opacity: 1; animation-timing-function: steps(1, end); }
  32.58% { opacity: 0; animation-timing-function: steps(1, end); }
  43.18% { opacity: 1; animation-timing-function: steps(1, end); }
  51% { opacity: 0; animation-timing-function: steps(1, end); }
  58% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-tree-pine-playful-fx-lights-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.58% { opacity: 1; animation-timing-function: steps(1, end); }
  43.18% { opacity: 0; animation-timing-function: steps(1, end); }
  51% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@keyframes la-tree-pine-playful-fx-tip {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.36%, 75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-tree-pine-playful-fx-star {
  0% { opacity: 0; transform: rotate(-72deg) scale(.2); animation-timing-function: steps(1, end); }
  10.61% { opacity: 1; transform: rotate(-72deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.73% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-tree-pine-playful-fx-night {
  0%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { opacity: 1; transform: translateY(18px); }
}
@media (prefers-reduced-motion: reduce) { .la-tree-pine-playful .la-tree-pine-playful__fx-night, .la-tree-pine-playful .la-tree-pine-playful__fx-dark, .la-tree-pine-playful .la-tree-pine-playful__fx-lights-a, .la-tree-pine-playful .la-tree-pine-playful__fx-lights-b, .la-tree-pine-playful .la-tree-pine-playful__fx-tip, .la-tree-pine-playful .la-tree-pine-playful__fx-star { animation: none !important; } }
`

export function TreePinePlayfulIcon({ size = 24, animate, className, ...props }: TreePinePlayfulIconProps) {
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
      className={`la-tree-pine-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-tree-pine-playful-lights-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <g className="la-tree-pine-playful__fx-lights-a">
              <circle cx="12.2" cy="9.4" r="1.350" />
              <circle cx="8.9" cy="12.4" r="1.350" />
              <circle cx="14.2" cy="16.2" r="1.350" />
              <circle cx="7.4" cy="16.7" r="1.350" />
            </g>
            <g className="la-tree-pine-playful__fx-lights-b">
              <circle cx="14.7" cy="12.3" r="1.350" />
              <circle cx="10.8" cy="15.4" r="1.350" />
              <circle cx="17.2" cy="16.7" r="1.350" />
            </g>
          </g>
        </mask>
        <mask id={`la-tree-pine-playful-star-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <path className="la-tree-pine-playful__fx-tip" fill="#000" stroke="none" d="M7 0h10v6.9H7z" />
        </mask>
        <clipPath id={`la-tree-pine-playful-night-${uid}`}>
          <path className="la-tree-pine-playful__fx-night" d="M0 2h24v18H0z" />
        </clipPath>
      </defs>
      <g mask={`url(#la-tree-pine-playful-star-${uid})`}>
        <g mask={`url(#la-tree-pine-playful-lights-${uid})`}>
          <path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z" />
          <g clipPath={`url(#la-tree-pine-playful-night-${uid})`}>
            <path className="la-tree-pine-playful__fx-dark" fill="currentColor" stroke="none" d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z" />
          </g>
        </g>
      </g>
      <path d="M12 22v-3" />
      <path className="la-tree-pine-playful__fx-star" fill="currentColor" stroke="none" d="M12 0.1L12.97 2.47L15.52 2.66L13.57 4.31L14.17 6.79L12 5.45L9.83 6.79L10.43 4.31L8.48 2.66L11.03 2.47z" />
    </svg>
  )
}

export default TreePinePlayfulIcon
