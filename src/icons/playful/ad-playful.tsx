import { useId, type SVGProps } from 'react'

export interface AdPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// You close it and it comes straight back: a pointer glides onto the ad and clicks, the ad shrinks away to nothing
// under it, and the moment the coast is clear it pops up again, right over the pointer.
const css = `
.la-ad-playful .la-ad-playful__ad { transform-box: view-box; transform-origin: 12px 12px; }
.la-ad-playful .la-ad-playful__fx-pointer { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-ad-playful .la-ad-playful__fx-halo { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-ad-playful:hover .la-ad-playful__ad, .la-ad-playful.la-on .la-ad-playful__ad { animation: la-ad-playful-ad 0.96s both; }
.la-ad-playful:hover .la-ad-playful__fx-pointer, .la-ad-playful.la-on .la-ad-playful__fx-pointer { animation: la-ad-playful-pointer 0.96s both; }
.la-ad-playful:hover .la-ad-playful__fx-halo, .la-ad-playful.la-on .la-ad-playful__fx-halo { animation: la-ad-playful-pointer 0.96s both; }
@keyframes la-ad-playful-ad {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  37.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.2% { opacity: 1; transform: scale(.12); animation-timing-function: steps(1, end); }
  49.32% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  70.8% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  91.2%, 100% { opacity: 1; transform: none; }
}
@keyframes la-ad-playful-pointer {
  0% { opacity: 0; transform: translate(15.4px, 15.4px) scale(.3); animation-timing-function: steps(1, end); }
  2.4% { opacity: 1; transform: translate(15.4px, 15.4px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.8% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  37.2% { opacity: 1; transform: translate(12px, 12px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48%, 67.2% { opacity: 1; transform: translate(12px, 12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72% { opacity: 1; transform: translate(12px, 12px) scale(.3); animation-timing-function: steps(1, end); }
  72.12%, 100% { opacity: 0; transform: translate(12px, 12px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-ad-playful .la-ad-playful__ad, .la-ad-playful .la-ad-playful__fx-pointer, .la-ad-playful .la-ad-playful__fx-halo { animation: none !important; } }
`

export function AdPlayfulIcon({ size = 24, animate, className, ...props }: AdPlayfulIconProps) {
  const uid = `la-ad-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-ad-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-m`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-ad-playful__fx-halo" fill="#000" stroke="#000" strokeWidth={4.4} d="M0 0l7.4 2.9-3.2 1.3L2.9 7.4z" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-m)`}>
        <g className="la-ad-playful__ad">
          <path d="M10 13H6" />
          <path d="M10 15v-4a2 2 0 0 0-4 0v4" />
          <path d="M14 14.5a.5.5 0 0 0 .5.5h1a2.5 2.5 0 0 0 2.5-2.5v-1A2.5 2.5 0 0 0 15.5 9h-1a.5.5 0 0 0-.5.5z" />
          <rect x="2" y="5" width="20" height="14" rx="2" />
        </g>
      </g>
      <path className="la-ad-playful__fx-pointer" fill="currentColor" strokeWidth={1.4} d="M0 0l7.4 2.9-3.2 1.3L2.9 7.4z" />
    </svg>
  )
}

export default AdPlayfulIcon
