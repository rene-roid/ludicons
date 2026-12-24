import { useId, type SVGProps } from 'react'

export interface SmartphonePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Just one more post: the feed comes up on the screen and is flicked on, a holiday picture, a happy face, and on the third
// one a big heart is tapped onto it; then the phone is put away.
const css = `
.la-smartphone-playful .la-smartphone-playful__fx-feed { opacity: 0; }
.la-smartphone-playful .la-smartphone-playful__fx-heart { transform-box: view-box; transform-origin: 12px 9.8px; transform: scale(0); }
.la-smartphone-playful:hover .la-smartphone-playful__fx-feed, .la-smartphone-playful.la-on .la-smartphone-playful__fx-feed { animation: la-smartphone-playful-fx-feed 1.2s steps(1, end) both; }
.la-smartphone-playful:hover .la-smartphone-playful__feed, .la-smartphone-playful.la-on .la-smartphone-playful__feed { animation: la-smartphone-playful-feed 1.2s both; }
.la-smartphone-playful:hover .la-smartphone-playful__fx-heart, .la-smartphone-playful.la-on .la-smartphone-playful__fx-heart { animation: la-smartphone-playful-fx-heart 1.2s both; }
@keyframes la-smartphone-playful-fx-feed {
  0% { opacity: 0; }
  2.5% { opacity: 1; }
  94.17%, 100% { opacity: 0; }
}
@keyframes la-smartphone-playful-feed {
  0% { transform: translateY(13.5px); animation-timing-function: steps(1, end); }
  2.5% { transform: translateY(13.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  15.83% { transform: translateY(0px); animation-timing-function: steps(1, end); }
  27.5% { transform: translateY(0px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.5% { transform: translateY(-9.9px); animation-timing-function: steps(1, end); }
  53.33% { transform: translateY(-9.9px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  67.5% { transform: translateY(-19.8px); animation-timing-function: steps(1, end); }
  85% { transform: translateY(-19.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  94.17% { transform: translateY(-31.3px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-smartphone-playful-fx-heart {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  67.5% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75% { transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80.83% { transform: none; animation-timing-function: steps(1, end); }
  94.25%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-playful .la-smartphone-playful__fx-feed, .la-smartphone-playful .la-smartphone-playful__feed, .la-smartphone-playful .la-smartphone-playful__fx-heart { animation: none !important; } }
`

export function SmartphonePlayfulIcon({ size = 24, animate, className, ...props }: SmartphonePlayfulIconProps) {
  const id = `la-smartphone-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-smartphone-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-screen`}>
          <path d="M6 3h12v13H6z" />
        </clipPath>
        <mask id={`${id}-posts`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="60">
          <path fill="#fff" stroke="none" d="M-12-12h48v60h-48z" />
          <g fill="#000" stroke="none">
            <path d="m6.8 13 3-4.2 2 2.6 1.4-1.6 2.6 3.2zM14.4 6.6a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z" />
            <path stroke="#000" strokeWidth={1.7} fill="none" d="M9.9 17.5v.6M14.1 17.5v.6M8.8 20.7q3.2 2.8 6.4 0" />
          </g>
        </mask>
        <mask id={`${id}-like`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-smartphone-playful__fx-heart" fill="#000" stroke="none" d="M12 12.8C10.7 11.9 8 10.1 8 7.9A2.1 2.1 0 0 1 12 7.4A2.1 2.1 0 0 1 16 7.9C16 10.1 13.3 11.9 12 12.8z" />
        </mask>
      </defs>
      <g className="la-smartphone-playful__fx-feed" clipPath={`url(#${id}-screen)`} fill="currentColor" stroke="none">
        <g className="la-smartphone-playful__feed">
          <path className="la-smartphone-playful__fx-feed-art" mask={`url(#${id}-posts)`} d="M6 5.5h12v8.6H6zM6 15.4h12v8.6H6z" />
          <g transform="translate(0 19.8)"><path className="la-smartphone-playful__fx-feed-art" mask={`url(#${id}-like)`} d="M6 5.5h12v8.6H6z" /></g>
        </g>
      </g>
      <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  )
}

export default SmartphonePlayfulIcon
