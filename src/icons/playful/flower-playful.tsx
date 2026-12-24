import { type SVGProps, useId } from 'react'

export interface FlowerPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Loves me, loves me not: the petals are plucked one after another and drop, and when the last one is gone the
// bare middle swells into a heart. It loves you, so all four petals burst back out, full of colour, and lighten.
const css = `
.la-flower-playful .la-flower-playful__fx-bl { opacity: 0; transform-box: view-box; transform-origin: 7.4px 16.6px; }
.la-flower-playful .la-flower-playful__fx-br { opacity: 0; transform-box: view-box; transform-origin: 16.6px 16.6px; }
.la-flower-playful .la-flower-playful__fx-tl { opacity: 0; transform-box: view-box; transform-origin: 7.4px 7.4px; }
.la-flower-playful .la-flower-playful__fx-tr { opacity: 0; transform-box: view-box; transform-origin: 16.6px 7.4px; }
.la-flower-playful .la-flower-playful__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-flower-playful .la-flower-playful__eye { transform-box: view-box; transform-origin: 12px 12px; }
.la-flower-playful .la-flower-playful__hollow { transform-origin: 0 0; }
.la-flower-playful:hover .la-flower-playful__petals, .la-flower-playful.la-on .la-flower-playful__petals { animation: la-flower-playful-petals 1.5s both; }
.la-flower-playful:hover .la-flower-playful__fx-bl, .la-flower-playful.la-on .la-flower-playful__fx-bl { animation: la-flower-playful-fx-bl 1.5s both; }
.la-flower-playful:hover .la-flower-playful__fx-br, .la-flower-playful.la-on .la-flower-playful__fx-br { animation: la-flower-playful-fx-br 1.5s both; }
.la-flower-playful:hover .la-flower-playful__fx-tl, .la-flower-playful.la-on .la-flower-playful__fx-tl { animation: la-flower-playful-fx-tl 1.5s both; }
.la-flower-playful:hover .la-flower-playful__fx-tr, .la-flower-playful.la-on .la-flower-playful__fx-tr { animation: la-flower-playful-fx-tr 1.5s both; }
.la-flower-playful:hover .la-flower-playful__middle, .la-flower-playful.la-on .la-flower-playful__middle { animation: la-flower-playful-middle 1.5s both; }
.la-flower-playful:hover .la-flower-playful__fx-heart, .la-flower-playful.la-on .la-flower-playful__fx-heart { animation: la-flower-playful-fx-heart 1.5s both; }
.la-flower-playful:hover .la-flower-playful__eye, .la-flower-playful.la-on .la-flower-playful__eye { animation: la-flower-playful-eye 1.5s both; }
.la-flower-playful:hover .la-flower-playful__hollow, .la-flower-playful.la-on .la-flower-playful__hollow { animation: la-flower-playful-hollow 1.5s both; }
@keyframes la-flower-playful-hollow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  6% { transform: scale(0); animation-timing-function: linear; }
  86% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-flower-playful-eye {
  0% { transform: scale(.76); animation-timing-function: linear; }
  6% { transform: scale(.76); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.33% { transform: none; animation-timing-function: linear; }
  79.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  85.33% { transform: scale(.76); animation-timing-function: steps(1, end); }
  99%, 100% { transform: none; }
}
@keyframes la-flower-playful-petals {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  85.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-flower-playful-fx-bl {
  0% { opacity: 1; transform: translate(0.1px, -0.1px) scale(1.279); animation-timing-function: linear; }
  6% { opacity: 1; transform: translate(0.1px, -0.1px) scale(1.279); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.67% { opacity: 1; transform: translate(-1.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33.33% { opacity: 1; transform: translate(-2.2px, 4.9px) rotate(-70deg) scale(.32); animation-timing-function: steps(1, end); }
  33.4% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  72.67% { opacity: 1; transform: translate(1.61px, -1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.33% { opacity: 1; transform: translate(0.1px, -0.1px) scale(1.279); animation-timing-function: linear; }
  98.67% { opacity: 1; transform: translate(0.1px, -0.1px) scale(1.279); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0.1px, -0.1px) scale(1.279); }
}
@keyframes la-flower-playful-fx-br {
  0% { opacity: 1; transform: translate(-0.1px, -0.1px) scale(1.279); animation-timing-function: linear; }
  6% { opacity: 1; transform: translate(-0.1px, -0.1px) scale(1.279); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  19.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; transform: translate(1.4px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.67% { opacity: 1; transform: translate(2.2px, 4.9px) rotate(70deg) scale(.32); animation-timing-function: steps(1, end); }
  40.73% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  72.67% { opacity: 1; transform: translate(-1.61px, -1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.33% { opacity: 1; transform: translate(-0.1px, -0.1px) scale(1.279); animation-timing-function: linear; }
  98.67% { opacity: 1; transform: translate(-0.1px, -0.1px) scale(1.279); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-0.1px, -0.1px) scale(1.279); }
}
@keyframes la-flower-playful-fx-tl {
  0% { opacity: 1; transform: translate(0.1px, 0.1px) scale(1.279); animation-timing-function: linear; }
  6% { opacity: 1; transform: translate(0.1px, 0.1px) scale(1.279); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  26.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.33% { opacity: 1; transform: translate(-1.4px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { opacity: 1; transform: translate(-2.2px, 14.1px) rotate(-70deg) scale(.32); animation-timing-function: steps(1, end); }
  48.07% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  72.67% { opacity: 1; transform: translate(1.61px, 1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.33% { opacity: 1; transform: translate(0.1px, 0.1px) scale(1.279); animation-timing-function: linear; }
  98.67% { opacity: 1; transform: translate(0.1px, 0.1px) scale(1.279); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0.1px, 0.1px) scale(1.279); }
}
@keyframes la-flower-playful-fx-tr {
  0% { opacity: 1; transform: translate(-0.1px, 0.1px) scale(1.279); animation-timing-function: linear; }
  6% { opacity: 1; transform: translate(-0.1px, 0.1px) scale(1.279); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  34% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.67% { opacity: 1; transform: translate(1.4px, -1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55.33% { opacity: 1; transform: translate(2.2px, 14.1px) rotate(70deg) scale(.32); animation-timing-function: steps(1, end); }
  55.4% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  72.67% { opacity: 1; transform: translate(-1.61px, 1.61px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85.33% { opacity: 1; transform: translate(-0.1px, 0.1px) scale(1.279); animation-timing-function: linear; }
  98.67% { opacity: 1; transform: translate(-0.1px, 0.1px) scale(1.279); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-0.1px, 0.1px) scale(1.279); }
}
@keyframes la-flower-playful-middle {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  52.67% { opacity: 0; animation-timing-function: steps(1, end); }
  73.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-flower-playful-fx-heart {
  0% { opacity: 0; transform: scale(.35); animation-timing-function: steps(1, end); }
  52.67% { opacity: 1; transform: scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  67.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.33% { opacity: 1; transform: scale(.35); animation-timing-function: steps(1, end); }
  73.4% { opacity: 0; transform: scale(.35); }
  100% { opacity: 0; transform: scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-flower-playful .la-flower-playful__hollow, .la-flower-playful .la-flower-playful__eye, .la-flower-playful .la-flower-playful__petals, .la-flower-playful .la-flower-playful__fx-bl, .la-flower-playful .la-flower-playful__fx-br, .la-flower-playful .la-flower-playful__fx-tl, .la-flower-playful .la-flower-playful__fx-tr, .la-flower-playful .la-flower-playful__middle, .la-flower-playful .la-flower-playful__fx-heart { animation: none !important; } }
`

export function FlowerPlayfulIcon({ size = 24, animate, className, ...props }: FlowerPlayfulIconProps) {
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
      className={`la-flower-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-flower-playful-eye-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <circle className="la-flower-playful__eye" cx="12" cy="12" r="5.2" fill="#000" stroke="none" />
          <g fill="#000" stroke="none">
            <g transform="translate(7.5 7.5)"><circle className="la-flower-playful__hollow" r="3.55" /></g>
            <g transform="translate(16.5 7.5)"><circle className="la-flower-playful__hollow" r="3.55" /></g>
            <g transform="translate(7.5 16.5)"><circle className="la-flower-playful__hollow" r="3.55" /></g>
            <g transform="translate(16.5 16.5)"><circle className="la-flower-playful__hollow" r="3.55" /></g>
          </g>
        </mask>
      </defs>
      <circle className="la-flower-playful__middle" cx="12" cy="12" r="3" />
      <g className="la-flower-playful__petals">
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
      <g mask={`url(#la-flower-playful-eye-${uid})`} fill="currentColor" stroke="none">
        <circle className="la-flower-playful__fx-bl" cx="7.4" cy="16.6" r="4.3" />
        <circle className="la-flower-playful__fx-br" cx="16.6" cy="16.6" r="4.3" />
        <circle className="la-flower-playful__fx-tl" cx="7.4" cy="7.4" r="4.3" />
        <circle className="la-flower-playful__fx-tr" cx="16.6" cy="7.4" r="4.3" />
      </g>
      <path className="la-flower-playful__fx-heart" fill="currentColor" d="M12 18.5 6.2 12.7a3.7 3.7 0 0 1 5.2-5.2l.6.6.6-.6a3.7 3.7 0 0 1 5.2 5.2z" />
    </svg>
  )
}

export default FlowerPlayfulIcon
