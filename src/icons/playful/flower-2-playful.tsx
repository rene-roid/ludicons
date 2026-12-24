import { type SVGProps, useId } from 'react'

export interface Flower2PlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A bee calls: it buzzes up out of the distance, settles its striped weight on the middle of the flower, which
// gives under it, drinks, and buzzes off again; the petals are left full and solid before they clear from the middle out.
const css = `
.la-flower-2-playful .la-flower-2-playful__clear { transform-box: view-box; transform-origin: 12px 8px; }
.la-flower-2-playful .la-flower-2-playful__fx-bee { opacity: 0; transform-box: view-box; transform-origin: 12px 8px; }
.la-flower-2-playful .la-flower-2-playful__wings { transform-box: view-box; transform-origin: 12.6px 6px; }
.la-flower-2-playful .la-flower-2-playful__fx-petals { opacity: 0; }
.la-flower-2-playful:hover .la-flower-2-playful__fx-bee, .la-flower-2-playful.la-on .la-flower-2-playful__fx-bee { animation: la-flower-2-playful-fx-bee 1.28s both; }
.la-flower-2-playful:hover .la-flower-2-playful__wings, .la-flower-2-playful.la-on .la-flower-2-playful__wings { animation: la-flower-2-playful-wings 1.28s both; }
.la-flower-2-playful:hover .la-flower-2-playful__head, .la-flower-2-playful.la-on .la-flower-2-playful__head { animation: la-flower-2-playful-head 1.28s both; }
.la-flower-2-playful:hover .la-flower-2-playful__fx-petals, .la-flower-2-playful.la-on .la-flower-2-playful__fx-petals { animation: la-flower-2-playful-fx-petals 1.28s both; }
.la-flower-2-playful:hover .la-flower-2-playful__clear, .la-flower-2-playful.la-on .la-flower-2-playful__clear { animation: la-flower-2-playful-clear 1.28s both; }
@keyframes la-flower-2-playful-clear {
  0%, 82% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-flower-2-playful-fx-bee {
  0% { opacity: 0; transform: translate(9px, 9px) scale(.2); animation-timing-function: steps(1, end); }
  4.69% { opacity: 1; transform: translate(9.5px, 9px) scale(.2); animation-timing-function: linear; }
  11.72% { opacity: 1; transform: translate(8.2px, 4.2px) scale(.5); animation-timing-function: linear; }
  19.53% { opacity: 1; transform: translate(4.8px, -1.2px) scale(.8); animation-timing-function: ease-out; }
  29.69% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  59.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.19% { opacity: 1; transform: translate(-3.4px, -1.6px) rotate(-12deg) scale(.85); animation-timing-function: linear; }
  74.22% { opacity: 1; transform: translate(-7.6px, 1.6px) rotate(-20deg) scale(.55); animation-timing-function: linear; }
  81.25% { opacity: 1; transform: translate(-9.4px, 7px) rotate(-30deg) scale(.2); animation-timing-function: steps(1, end); }
  81.33% { opacity: 0; transform: translate(9px, 9px) scale(.2); }
  100% { opacity: 0; transform: translate(9px, 9px) scale(.2); }
}
@keyframes la-flower-2-playful-wings {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.69% { transform: scale(1, .45); animation-timing-function: steps(1, end); }
  9.38% { transform: none; animation-timing-function: steps(1, end); }
  14.06% { transform: scale(1, .45); animation-timing-function: steps(1, end); }
  18.75% { transform: none; animation-timing-function: steps(1, end); }
  23.44% { transform: scale(1, .45); animation-timing-function: steps(1, end); }
  28.13% { transform: none; animation-timing-function: steps(1, end); }
  60.94% { transform: scale(1, .45); animation-timing-function: steps(1, end); }
  65.63% { transform: none; animation-timing-function: steps(1, end); }
  70.31% { transform: scale(1, .45); animation-timing-function: steps(1, end); }
  75% { transform: none; animation-timing-function: steps(1, end); }
  79.69% { transform: scale(1, .45); animation-timing-function: steps(1, end); }
  81.25% { transform: none; }
  100% { transform: none; }
}
@keyframes la-flower-2-playful-head {
  0% { transform: none; animation-timing-function: steps(1, end); }
  28.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.59% { transform: translateY(1.4px); animation-timing-function: steps(1, end); }
  58.59% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.31% { transform: none; }
  100% { transform: none; }
}
@keyframes la-flower-2-playful-fx-petals {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62.5% { opacity: 1; animation-timing-function: steps(1, end); }
  98%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flower-2-playful .la-flower-2-playful__clear, .la-flower-2-playful .la-flower-2-playful__fx-bee, .la-flower-2-playful .la-flower-2-playful__wings, .la-flower-2-playful .la-flower-2-playful__head, .la-flower-2-playful .la-flower-2-playful__fx-petals { animation: none !important; } }
`

export function Flower2PlayfulIcon({ size = 24, animate, className, ...props }: Flower2PlayfulIconProps) {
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
      className={`la-flower-2-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-flower-2-playful-bee-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <g className="la-flower-2-playful__fx-bee">
            <path fill="#000" stroke="#000" strokeWidth={2.4} d="M7.8 9.4a4.2 3 0 0 1 8.4 0 4.2 3 0 0 1-8.4 0M10.2 6a1.7 2.6-20 0 1 3-1.2A1.8 2.7 30 0 1 15.8 6" />
          </g>
        </mask>
        <mask id={`la-flower-2-playful-stripes-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={1.1} d="M10.7 5v8M13.2 5v8" />
        </mask>
        <mask id={`la-flower-2-playful-clear-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-flower-2-playful__clear" fill="#000" stroke="none" d="M12 5a3 3 0 1 1 3 3 3 3 0 1 1-3 3 3 3 0 1 1-3-3 3 3 0 1 1 3-3" />
        </mask>
      </defs>
      <g mask={`url(#la-flower-2-playful-bee-${uid})`}>
        <g className="la-flower-2-playful__head">
          <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
          <circle cx="12" cy="8" r="2" />
          <g mask={`url(#la-flower-2-playful-clear-${uid})`}><path className="la-flower-2-playful__fx-petals" fill="currentColor" stroke="none" fillRule="evenodd" d="M12 5a3 3 0 1 1 3 3 3 3 0 1 1-3 3 3 3 0 1 1-3-3 3 3 0 1 1 3-3" /></g>
        </g>
        <path d="M12 10v12" />
        <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5" />
        <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5" />
      </g>
      <g className="la-flower-2-playful__fx-bee" fill="currentColor" stroke="none">
        <ellipse className="la-flower-2-playful__fx-bee-body" cx="12" cy="9.4" rx="4.2" ry="3" mask={`url(#la-flower-2-playful-stripes-${uid})`} />
        <g className="la-flower-2-playful__wings">
          <ellipse className="la-flower-2-playful__fx-bee-wing-1" cx="11" cy="4.2" rx="1.5" ry="2.5" transform="rotate(-22 11 4.2)" />
          <ellipse className="la-flower-2-playful__fx-bee-wing-2" cx="14" cy="4.4" rx="1.5" ry="2.5" transform="rotate(28 14 4.4)" />
        </g>
      </g>
    </svg>
  )
}

export default Flower2PlayfulIcon
