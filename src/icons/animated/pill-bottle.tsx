import { type SVGProps, useId } from 'react'

export interface PillBottleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Time for your medicine: the lid flips open, a capsule and a tablet leap out, turn over in the air and dive back in,
// and the lid claps shut on them with a thud.
const css = `
.la-pill-bottle { overflow: visible; }
.la-pill-bottle__fx-rim { opacity: 0; }
.la-pill-bottle__fx-tablet, .la-pill-bottle__fx-capsule { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-pill-bottle__lid { transform-box: view-box; transform-origin: 4.5px 6.5px; }
.la-pill-bottle:hover .la-pill-bottle__lid, .la-pill-bottle.la-on .la-pill-bottle__lid { animation: la-pill-bottle-lid 1.2s both; }
.la-pill-bottle:hover .la-pill-bottle__bottle, .la-pill-bottle.la-on .la-pill-bottle__bottle { animation: la-pill-bottle-bottle 1.2s both; }
.la-pill-bottle:hover .la-pill-bottle__fx-rim, .la-pill-bottle.la-on .la-pill-bottle__fx-rim { animation: la-pill-bottle-rim 1.2s both; }
.la-pill-bottle:hover .la-pill-bottle__fx-capsule, .la-pill-bottle.la-on .la-pill-bottle__fx-capsule { animation: la-pill-bottle-capsule 1.2s both; }
.la-pill-bottle:hover .la-pill-bottle__fx-tablet, .la-pill-bottle.la-on .la-pill-bottle__fx-tablet { animation: la-pill-bottle-tablet 1.2s both; }
@keyframes la-pill-bottle-lid {
  0%, 2.5% { transform: rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: rotate(-112deg); }
  63.33% { transform: rotate(-112deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75%, 100% { transform: rotate(0deg); }
}
@keyframes la-pill-bottle-bottle {
  0%, 75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.67%, 100% { transform: none; }
}
@keyframes la-pill-bottle-rim {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  98.33%, 100% { opacity: 0; }
}
@keyframes la-pill-bottle-capsule {
  0% { opacity: 0; transform: translate(11px, 13px); animation-timing-function: steps(1, end); }
  14.17% { opacity: 1; transform: translate(11px, 13px) rotate(0deg); animation-timing-function: linear; }
  19.58% { opacity: 1; transform: translate(11.2px, 4.2px) rotate(50deg); animation-timing-function: linear; }
  25% { opacity: 1; transform: translate(11.4px, -2px) rotate(100deg); animation-timing-function: linear; }
  30.42% { opacity: 1; transform: translate(11.6px, -5.8px) rotate(150deg); animation-timing-function: linear; }
  35.83% { opacity: 1; transform: translate(11.8px, -7px) rotate(200deg); animation-timing-function: linear; }
  41.25% { opacity: 1; transform: translate(12px, -5.8px) rotate(250deg); animation-timing-function: linear; }
  46.67% { opacity: 1; transform: translate(12.2px, -2px) rotate(300deg); animation-timing-function: linear; }
  52.08% { opacity: 1; transform: translate(12.4px, 4.2px) rotate(350deg); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translate(12.6px, 13px) rotate(400deg); animation-timing-function: steps(1, end); }
  57.58%, 100% { opacity: 0; transform: translate(12.6px, 13px); }
}
@keyframes la-pill-bottle-tablet {
  0% { opacity: 0; transform: translate(14px, 13px); animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: translate(14px, 13px) rotate(0deg); animation-timing-function: linear; }
  30.42% { opacity: 1; transform: translate(13.6px, 6.4px) rotate(-38deg); animation-timing-function: linear; }
  35.83% { opacity: 1; transform: translate(13.1px, 1.8px) rotate(-75deg); animation-timing-function: linear; }
  41.25% { opacity: 1; transform: translate(12.7px, -1.1px) rotate(-112deg); animation-timing-function: linear; }
  46.67% { opacity: 1; transform: translate(12.2px, -2px) rotate(-150deg); animation-timing-function: linear; }
  52.08% { opacity: 1; transform: translate(11.8px, -1.1px) rotate(-188deg); animation-timing-function: linear; }
  57.5% { opacity: 1; transform: translate(11.3px, 1.8px) rotate(-225deg); animation-timing-function: linear; }
  62.92% { opacity: 1; transform: translate(10.9px, 6.4px) rotate(-262deg); animation-timing-function: linear; }
  68.33% { opacity: 1; transform: translate(10.4px, 13px) rotate(-300deg); animation-timing-function: steps(1, end); }
  68.42%, 100% { opacity: 0; transform: translate(10.4px, 13px); }
}
@media (prefers-reduced-motion: reduce) { .la-pill-bottle .la-pill-bottle__lid, .la-pill-bottle .la-pill-bottle__bottle, .la-pill-bottle .la-pill-bottle__fx-rim, .la-pill-bottle .la-pill-bottle__fx-capsule, .la-pill-bottle .la-pill-bottle__fx-tablet { animation: none !important; } }
`

export function PillBottleIcon({ size = 24, animate, className, ...props }: PillBottleIconProps) {
  const id = `la-pill-bottle-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-pill-bottle${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-out`}><rect x="-6" y="-20" width="36" height="26.5" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-out)`}>
        <g className="la-pill-bottle__fx-tablet">
          <path className="la-pill-bottle__fx-tablet-face" fill="currentColor" stroke="none" fillRule="evenodd" d="M0-2.7a2.7 2.7 0 1 0 0 5.4a2.7 2.7 0 1 0 0-5.4zM-1.6-.5h3.2v1h-3.2z" />
        </g>
        <g className="la-pill-bottle__fx-capsule">
          <rect className="la-pill-bottle__fx-capsule-shell" x="-4" y="-1.9" width="8" height="3.8" rx="1.9" strokeWidth={1.6} />
          <path className="la-pill-bottle__fx-capsule-half" fill="currentColor" stroke="none" d="M0-2.5h2.1a2.5 2.5 0 0 1 0 5H0z" />
        </g>
      </g>
      <g className="la-pill-bottle__bottle">
        <path d="M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4" />
        <path d="M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" />
        <path className="la-pill-bottle__fx-rim" d="M6 7h12" />
        <rect className="la-pill-bottle__lid" width="16" height="5" x="4" y="2" rx="1" />
      </g>
    </svg>
  )
}

export default PillBottleIcon
