import { type SVGProps, useId } from 'react'

export interface FlowerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loves me, loves me not: the petals are plucked one after another and drop, and when the last one is gone the
// bare middle swells into a heart. It loves you, so all four petals burst back out.
const css = `
.la-flower .la-flower__fx-bl { opacity: 0; transform-box: view-box; transform-origin: 7.4px 16.6px; }
.la-flower .la-flower__fx-br { opacity: 0; transform-box: view-box; transform-origin: 16.6px 16.6px; }
.la-flower .la-flower__fx-tl { opacity: 0; transform-box: view-box; transform-origin: 7.4px 7.4px; }
.la-flower .la-flower__fx-tr { opacity: 0; transform-box: view-box; transform-origin: 16.6px 7.4px; }
.la-flower .la-flower__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-flower:hover .la-flower__petals, .la-flower.la-on .la-flower__petals { animation: la-flower-petals 1.36s both; }
.la-flower:hover .la-flower__fx-bl, .la-flower.la-on .la-flower__fx-bl { animation: la-flower-fx-bl 1.36s both; }
.la-flower:hover .la-flower__fx-br, .la-flower.la-on .la-flower__fx-br { animation: la-flower-fx-br 1.36s both; }
.la-flower:hover .la-flower__fx-tl, .la-flower.la-on .la-flower__fx-tl { animation: la-flower-fx-tl 1.36s both; }
.la-flower:hover .la-flower__fx-tr, .la-flower.la-on .la-flower__fx-tr { animation: la-flower-fx-tr 1.36s both; }
.la-flower:hover .la-flower__middle, .la-flower.la-on .la-flower__middle { animation: la-flower-middle 1.36s both; }
.la-flower:hover .la-flower__fx-heart, .la-flower.la-on .la-flower__fx-heart { animation: la-flower-fx-heart 1.36s both; }
@keyframes la-flower-petals {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2.94% { opacity: 0; animation-timing-function: steps(1, end); }
  90.44% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-flower-fx-bl {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  6.62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.76% { opacity: 1; transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.15% { opacity: 1; transform: translate(-2.2px, 4.9px) rotate(-70deg) scale(.32); animation-timing-function: steps(1, end); }
  30.22% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  73.53% { opacity: 1; transform: translate(1.61px, -1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.03% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.44% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  98.53% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-flower-fx-br {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  14.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.85% { opacity: 1; transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.24% { opacity: 1; transform: translate(2.2px, 4.9px) rotate(70deg) scale(.32); animation-timing-function: steps(1, end); }
  38.31% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  73.53% { opacity: 1; transform: translate(-1.61px, -1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.03% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.44% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  98.53% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-flower-fx-tl {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  22.79% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.94% { opacity: 1; transform: translate(-1.4px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.32% { opacity: 1; transform: translate(-2.2px, 14.1px) rotate(-70deg) scale(.32); animation-timing-function: steps(1, end); }
  46.4% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  73.53% { opacity: 1; transform: translate(1.61px, 1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.03% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.44% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  98.53% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-flower-fx-tr {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  2.94% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  30.88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.03% { opacity: 1; transform: translate(1.4px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.41% { opacity: 1; transform: translate(2.2px, 14.1px) rotate(70deg) scale(.32); animation-timing-function: steps(1, end); }
  54.49% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  73.53% { opacity: 1; transform: translate(-1.61px, 1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  86.03% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90.44% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  98.53% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-flower-middle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  51.47% { opacity: 0; animation-timing-function: steps(1, end); }
  74.26% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-flower-fx-heart {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  51.47% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.03% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.26% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  74.34% { opacity: 0; transform: scale(.35); }
  100% { opacity: 0; transform: scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-flower .la-flower__petals, .la-flower .la-flower__fx-bl, .la-flower .la-flower__fx-br, .la-flower .la-flower__fx-tl, .la-flower .la-flower__fx-tr, .la-flower .la-flower__middle, .la-flower .la-flower__fx-heart { animation: none !important; } }
`

export function FlowerIcon({ size = 24, animate, className, ...props }: FlowerIconProps) {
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
      className={`la-flower${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-flower-eye-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <circle cx="12" cy="12" r="5.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle className="la-flower__middle" cx="12" cy="12" r="3" />
      <g className="la-flower__petals">
        <path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" />
        <path d="M12 7.5V9" />
        <path d="M7.5 12H9" />
        <path d="M16.5 12H15" />
        <path d="M12 16.5V15" />
        <path d="m8 8 1.88 1.88" />
        <path d="M14.12 9.88 16 8" />
        <path d="m8 16 1.88-1.88" />
        <path d="M14.12 14.12 16 16" />
      </g>
      <g mask={`url(#la-flower-eye-${uid})`} fill="currentColor" stroke="none">
        <circle className="la-flower__fx-bl" cx="7.4" cy="16.6" r="4.3" />
        <circle className="la-flower__fx-br" cx="16.6" cy="16.6" r="4.3" />
        <circle className="la-flower__fx-tl" cx="7.4" cy="7.4" r="4.3" />
        <circle className="la-flower__fx-tr" cx="16.6" cy="7.4" r="4.3" />
      </g>
      <path className="la-flower__fx-heart" fill="currentColor" d="M12 18.5 6.2 12.7a3.7 3.7 0 0 1 5.2-5.2l.6.6.6-.6a3.7 3.7 0 0 1 5.2 5.2z" />
    </svg>
  )
}

export default FlowerIcon
