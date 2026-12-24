import { type SVGProps, useId } from 'react'

export interface MailSearchPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Found: the flap swings open, the lens travels up to the envelope, grows as it looks right inside, and there in
// the glass is a heart, beating; so that is what the letter is about. The lens goes home and the flap is slapped
// shut.
const css = `
.la-mail-search-playful .la-mail-search-playful__fx-lower { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-search-playful .la-mail-search-playful__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-search-playful .la-mail-search-playful__lens { transform-box: view-box; transform-origin: 18px 18px; }
.la-mail-search-playful .la-mail-search-playful__beat { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-search-playful .la-mail-search-playful__fx-mouth, .la-mail-search-playful .la-mail-search-playful__fx-glass, .la-mail-search-playful .la-mail-search-playful__fx-lower, .la-mail-search-playful .la-mail-search-playful__fx-raised, .la-mail-search-playful .la-mail-search-playful__fx-heart { opacity: 0; }
.la-mail-search-playful:hover .la-mail-search-playful__envelope, .la-mail-search-playful.la-on .la-mail-search-playful__envelope { animation: la-mail-search-playful-envelope 1.35s both; }
.la-mail-search-playful:hover .la-mail-search-playful__fx-lower, .la-mail-search-playful.la-on .la-mail-search-playful__fx-lower { animation: la-mail-search-playful-show-lower 1.35s both; }
.la-mail-search-playful:hover .la-mail-search-playful__fx-raised, .la-mail-search-playful.la-on .la-mail-search-playful__fx-raised { animation: la-mail-search-playful-show-raised 1.35s both; }
.la-mail-search-playful:hover .la-mail-search-playful__fx-mouth, .la-mail-search-playful.la-on .la-mail-search-playful__fx-mouth { animation: la-mail-search-playful-show-mouth 1.35s both; }
.la-mail-search-playful:hover .la-mail-search-playful__lens, .la-mail-search-playful.la-on .la-mail-search-playful__lens { animation: la-mail-search-playful-lens 1.35s both; }
.la-mail-search-playful:hover .la-mail-search-playful__fx-glass, .la-mail-search-playful.la-on .la-mail-search-playful__fx-glass { animation: la-mail-search-playful-show-glass 1.35s both; }
.la-mail-search-playful:hover .la-mail-search-playful__fx-heart, .la-mail-search-playful.la-on .la-mail-search-playful__fx-heart { animation: la-mail-search-playful-show-heart 1.35s both; }
.la-mail-search-playful:hover .la-mail-search-playful__beat, .la-mail-search-playful.la-on .la-mail-search-playful__beat { animation: la-mail-search-playful-beat 1.35s both; }
@keyframes la-mail-search-playful-envelope {
  0% { transform: none; animation-timing-function: linear; }
  75.556% { transform: none; animation-timing-function: ease-out; }
  78.519% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  90.37%, 100% { transform: none; }
}
@keyframes la-mail-search-playful-show-lower {
  0% { opacity: 0; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  2.963% { opacity: 1; transform: scaleY(.62); animation-timing-function: linear; }
  10.37% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  72.593% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  75.556% { opacity: 1; transform: scaleY(.62); animation-timing-function: steps(1, end); }
  76.296%, 100% { opacity: 0; transform: scaleY(.62); }
}
@keyframes la-mail-search-playful-show-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  10.37% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  18.519% { opacity: 1; transform: scaleY(.95); animation-timing-function: linear; }
  65.926% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  72.519% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  72.593%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-search-playful-show-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.37% { opacity: 1; animation-timing-function: steps(1, end); }
  72.593%, 100% { opacity: 0; }
}
@keyframes la-mail-search-playful-lens {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  8.889% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  31.111% { transform: translate(-6px, -10.5px) scale(1.8); stroke-width: 1.25px; animation-timing-function: linear; }
  58.519% { transform: translate(-6px, -10.5px) scale(1.8); stroke-width: 1.25px; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  80%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-mail-search-playful-show-glass {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.963% { opacity: 1; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; }
}
@keyframes la-mail-search-playful-show-heart {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.852% { opacity: 1; animation-timing-function: steps(1, end); }
  59.259%, 100% { opacity: 0; }
}
@keyframes la-mail-search-playful-beat {
  0% { transform: scale(.3); animation-timing-function: linear; }
  31.852% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.519% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.963% { transform: scale(1.15); animation-timing-function: ease-in-out; }
  48.148% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.593% { transform: scale(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59.259% { transform: scale(.3); animation-timing-function: steps(1, end); }
  62.222%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-search-playful .la-mail-search-playful__envelope, .la-mail-search-playful .la-mail-search-playful__fx-lower, .la-mail-search-playful .la-mail-search-playful__fx-raised, .la-mail-search-playful .la-mail-search-playful__fx-mouth, .la-mail-search-playful .la-mail-search-playful__lens, .la-mail-search-playful .la-mail-search-playful__fx-glass, .la-mail-search-playful .la-mail-search-playful__fx-heart, .la-mail-search-playful .la-mail-search-playful__beat { animation: none !important; } }
`

export function MailSearchPlayfulIcon({ size = 24, animate, className, ...props }: MailSearchPlayfulIconProps) {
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
      className={`la-mail-search-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-mail-search-playful-mouth-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mail-search-playful__fx-mouth" fill="#000" stroke="none" d="M0 0h24v7H0z" />
        </mask>
        <mask id={`la-mail-search-playful-behind-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-mail-search-playful__lens">
            <path className="la-mail-search-playful__fx-glass" fill="#000" stroke="#000" strokeWidth="3.2" d="M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
            <path className="la-mail-search-playful__fx-glass" stroke="#000" strokeWidth="3.2" d="m22 22-1.5-1.5" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-mail-search-playful-behind-${uid})`}>
        <g className="la-mail-search-playful__envelope">
          <g mask={`url(#la-mail-search-playful-mouth-${uid})`}>
            <path d="M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5" />
          </g>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          <path className="la-mail-search-playful__fx-lower" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          <path className="la-mail-search-playful__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
        </g>
      </g>
      <g className="la-mail-search-playful__lens">
        <circle cx="18" cy="18" r="3" />
        <path d="m22 22-1.5-1.5" />
      </g>
      <g className="la-mail-search-playful__beat">
        <path className="la-mail-search-playful__fx-heart" fill="currentColor" stroke="none" d="M12 10.1 9.4 7.5a1.6 1.6 0 0 1 2.26-2.26l.34.34.34-.34a1.6 1.6 0 0 1 2.26 2.26z" />
      </g>
    </svg>
  )
}

export default MailSearchPlayfulIcon
