import { type SVGProps, useId } from 'react'

export interface PersonCyclingPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Phone home: the rider pedals off, pulls up the front wheel, and the bike lifts off the ground and away, smaller and smaller, until it is flying right across
// the face of a huge solid moon, a white rider on black, still pedalling; then the moon goes down and the bike comes back in to land.
// Rider and moon are each masked by the other, so the one is always white where it crosses the other. The foot goes round a small crank and the
// knee is computed from it.
const css = `
.la-person-cycling-playful .la-person-cycling-playful__fx-limb { opacity: 0; }
.la-person-cycling-playful .la-person-cycling-playful__ride { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-person-cycling-playful .la-person-cycling-playful__spin-f { transform-box: view-box; transform-origin: 18.5px 17.5px; }
.la-person-cycling-playful .la-person-cycling-playful__spin-b { transform-box: view-box; transform-origin: 5.5px 17.5px; }
.la-person-cycling-playful .la-person-cycling-playful__fx-moon { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-person-cycling-playful:hover .la-person-cycling-playful__fx-limb, .la-person-cycling-playful.la-on .la-person-cycling-playful__fx-limb { animation: la-person-cycling-playful-limb 1.65s both; }
.la-person-cycling-playful:hover .la-person-cycling-playful__joined, .la-person-cycling-playful.la-on .la-person-cycling-playful__joined { animation: la-person-cycling-playful-joined 1.65s both; }
.la-person-cycling-playful:hover .la-person-cycling-playful__ride, .la-person-cycling-playful.la-on .la-person-cycling-playful__ride { animation: la-person-cycling-playful-ride 1.65s both; }
.la-person-cycling-playful:hover .la-person-cycling-playful__leg, .la-person-cycling-playful.la-on .la-person-cycling-playful__leg { animation: la-person-cycling-playful-leg 1.65s linear both; }
.la-person-cycling-playful:hover .la-person-cycling-playful__spin-f, .la-person-cycling-playful.la-on .la-person-cycling-playful__spin-f, .la-person-cycling-playful:hover .la-person-cycling-playful__spin-b, .la-person-cycling-playful.la-on .la-person-cycling-playful__spin-b { animation: la-person-cycling-playful-spin-f 1.65s both; }
.la-person-cycling-playful:hover .la-person-cycling-playful__fx-moon, .la-person-cycling-playful.la-on .la-person-cycling-playful__fx-moon { animation: la-person-cycling-playful-moon 1.65s both; }
@keyframes la-person-cycling-playful-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.06% { opacity: 1; animation-timing-function: steps(1, end); }
  99.88%, 100% { opacity: 0; }
}
@keyframes la-person-cycling-playful-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.06% { opacity: 0; animation-timing-function: steps(1, end); }
  99.88%, 100% { opacity: 1; }
}
@keyframes la-person-cycling-playful-ride {
  0%, 13.94% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.24% { transform: translate(0px, 0px) scale(1) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.94% { transform: translate(-1.5px, -1px) scale(0.8) rotate(-22deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.64% { transform: translate(-1.6px, 0.1px) scale(0.66) rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.88% { transform: translate(1.4px, -0.7px) scale(0.66) rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.06% { transform: translate(0px, 0px) scale(1) rotate(7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.91%, 100% { transform: none; }
}
@keyframes la-person-cycling-playful-leg {
  0% { d: path('M9.3 11.3L11 13Q11.9 13.9 11.9 15.2L12 17.5'); }
  6.06% { d: path('M9.3 11.3L11 12.9Q11.9 13.8 11.8 15.1L11.5 17.4'); }
  10.91% { d: path('M9.3 11.3L11.4 12.4Q12.5 13.1 11.8 14.1L10.5 16.1'); }
  14.55% { d: path('M9.3 11.3L11.6 11.7Q12.9 11.9 12.2 13L11 14.9'); }
  18.18% { d: path('M9.3 11.3L11.6 11.1Q12.9 11 12.6 12.3L12.1 14.5'); }
  20.61% { d: path('M9.3 11.3L11.6 11.2Q12.9 11.2 12.9 12.5L12.9 14.8'); }
  24.24% { d: path('M9.3 11.3L11.6 11.9Q12.8 12.3 13.1 13.6L13.5 15.8'); }
  30.3% { d: path('M9.3 11.3L11 13Q11.9 13.9 12.1 15.2L12.4 17.4'); }
  33.94% { d: path('M9.3 11.3L11 12.9Q12 13.8 11.7 15L11.2 17.3'); }
  37.58% { d: path('M9.3 11.3L11.3 12.6Q12.4 13.2 11.7 14.3L10.5 16.3'); }
  41.21% { d: path('M9.3 11.3L11.6 11.9Q12.9 12.2 12.1 13.2L10.8 15.1'); }
  44.85% { d: path('M9.3 11.3L11.6 11.2Q12.9 11.1 12.5 12.3L11.8 14.5'); }
  48.48% { d: path('M9.3 11.3L11.6 11.3Q12.9 11.3 13 12.6L13 14.9'); }
  52.12% { d: path('M9.3 11.3L11.5 12.1Q12.8 12.5 13 13.7L13.5 16'); }
  55.76% { d: path('M9.3 11.3L11.1 12.8Q12.2 13.6 12.5 14.9L13 17.1'); }
  59.39% { d: path('M9.3 11.3L11 13Q11.9 13.9 11.9 15.2L11.9 17.5'); }
  65.45% { d: path('M9.3 11.3L11.4 12.5Q12.5 13.1 11.8 14.2L10.5 16.1'); }
  69.09% { d: path('M9.3 11.3L11.6 11.8Q12.9 12 12.2 13.1L10.9 15'); }
  72.73% { d: path('M9.3 11.3L11.6 11.1Q12.9 11 12.6 12.3L12 14.5'); }
  76.36% { d: path('M9.3 11.3L11.6 11.4Q12.9 11.4 13 12.7L13.1 15'); }
  80% { d: path('M9.3 11.3L11.5 12.2Q12.7 12.6 13 13.9L13.5 16.2'); }
  82.42% { d: path('M9.3 11.3L11.3 12.6Q12.4 13.3 12.7 14.6L13.3 16.8'); }
  87.27% { d: path('M9.3 11.3L11.1 12.9Q12.1 13.7 12.3 15L12.8 17.2'); }
  94.55%, 100% { d: path('M9.3 11.3L11 13Q11.9 13.9 11.9 15.2L12 17.5'); }
}
@keyframes la-person-cycling-playful-spin-f {
  0% { transform: rotate(-1620deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  9.09% { transform: rotate(-1560deg); animation-timing-function: linear; }
  81.82% { transform: rotate(-320deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-person-cycling-playful-moon {
  0%, 24.24% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.21%, 68.48% { transform: scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.03%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-person-cycling-playful .la-person-cycling-playful__fx-limb, .la-person-cycling-playful .la-person-cycling-playful__joined, .la-person-cycling-playful .la-person-cycling-playful__ride, .la-person-cycling-playful .la-person-cycling-playful__leg, .la-person-cycling-playful .la-person-cycling-playful__spin-f, .la-person-cycling-playful .la-person-cycling-playful__spin-b, .la-person-cycling-playful .la-person-cycling-playful__fx-moon { animation: none !important; } }
`

export function PersonCyclingPlayfulIcon({ size = 24, animate, className, ...props }: PersonCyclingPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-person-cycling-playful-sky-${uid}`
  const acrossId = `la-person-cycling-playful-across-${uid}`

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
      className={`la-person-cycling-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-person-cycling-playful__fx-moon" cx="12" cy="12" r="11" fill="black" stroke="none" />
        </mask>
        <mask id={acrossId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g fill="black" stroke="none">
            <circle cx="5.3" cy="7" r="1.5" />
            <circle cx="9" cy="3.9" r=".9" />
          </g>
          <g className="la-person-cycling-playful__ride" stroke="black" strokeWidth={2.3}>
            <path d="M9.408 11.408a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" />
            <path className="la-person-cycling-playful__leg" d="M9.3 11.3L11 13Q11.9 13.9 11.9 15.2L12 17.5" />
            <circle cx="16" cy="5" r="1" fill="black" />
            <circle cx="18.5" cy="17.5" r="3.5" />
            <circle cx="5.5" cy="17.5" r="3.5" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${skyId})`}>
        <g className="la-person-cycling-playful__ride">
          <g className="la-person-cycling-playful__joined">
            <path d="M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" />
          </g>
          <circle cx="16" cy="5" r="1" fill="currentColor" />
          <circle cx="18.5" cy="17.5" r="3.5" />
          <circle cx="5.5" cy="17.5" r="3.5" />
          <g className="la-person-cycling-playful__fx-limb">
            <path className="la-person-cycling-playful__fx-limb-s" d="M9.408 11.408a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17" />
            <path className="la-person-cycling-playful__fx-limb-s la-person-cycling-playful__leg" d="M9.3 11.3L11 13Q11.9 13.9 11.9 15.2L12 17.5" />
            <g strokeWidth={1.1}>
              <path className="la-person-cycling-playful__fx-limb-s la-person-cycling-playful__spin-f" d="M18.5 15.7v3.6" />
              <path className="la-person-cycling-playful__fx-limb-s la-person-cycling-playful__spin-b" d="M5.5 15.7v3.6" />
            </g>
          </g>
        </g>
      </g>
      <g mask={`url(#${acrossId})`}>
        <circle className="la-person-cycling-playful__fx-moon" cx="12" cy="12" r="11" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default PersonCyclingPlayfulIcon
