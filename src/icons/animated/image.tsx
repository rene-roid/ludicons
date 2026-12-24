import { type SVGProps, useId } from 'react'

export interface ImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A day in the picture: the sun goes down behind the mountain, night falls, a white moon comes up over the slope
// with two stars, and then it is morning and the sun is back.
const css = `
.la-image .la-image__fx-night { opacity: 0; transform: translate(0px, -19px); }
.la-image .la-image__fx-moon { opacity: 0; transform: translate(2.5px, 11.8px); }
.la-image .la-image__star-a, .la-image .la-image__star-b { transform-box: fill-box; transform-origin: center; }
.la-image:hover .la-image__sun, .la-image.la-on .la-image__sun { animation: la-image-set 1.3s both; }
.la-image:hover .la-image__fx-night, .la-image.la-on .la-image__fx-night { animation: la-image-night 1.3s both; }
.la-image:hover .la-image__fx-moon, .la-image.la-on .la-image__fx-moon { animation: la-image-moon 1.3s both; }
.la-image:hover .la-image__star-a, .la-image.la-on .la-image__star-a { animation: la-image-star-a 1.3s both; }
.la-image:hover .la-image__star-b, .la-image.la-on .la-image__star-b { animation: la-image-star-b 1.3s both; }
@keyframes la-image-set {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  21.54% { transform: translate(2.5px, 11.8px); animation-timing-function: linear; }
  75.38% { transform: translate(2.5px, 11.8px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  96.15%, 100% { transform: none; }
}
@keyframes la-image-night {
  0% { opacity: 1; transform: translate(0px, -19px); animation-timing-function: linear; }
  10% { opacity: 1; transform: translate(0px, -19px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.23% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  69.23% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.92%, 100% { opacity: 1; transform: translate(0px, -19px); }
}
@keyframes la-image-moon {
  0% { opacity: 1; transform: translate(2.5px, 11.8px); animation-timing-function: linear; }
  25.38% { opacity: 1; transform: translate(2.5px, 11.8px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  44.62% { opacity: 1; transform: none; animation-timing-function: linear; }
  63.08% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  77.69%, 100% { opacity: 1; transform: translate(2.5px, 11.8px); }
}
@keyframes la-image-star-a {
  0% { transform: scale(0); animation-timing-function: linear; }
  40% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.46% { transform: scale(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.69%, 100% { transform: none; }
}
@keyframes la-image-star-b {
  0% { transform: scale(0); animation-timing-function: linear; }
  46.92% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.38% { transform: scale(1.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image .la-image__sun, .la-image .la-image__fx-night, .la-image .la-image__fx-moon, .la-image .la-image__star-a, .la-image .la-image__star-b { animation: none !important; } }
`

export function ImageIcon({ size = 24, animate, className, ...props }: ImageIconProps) {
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
      className={`la-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-image-sky-${uid}`}>
          <path d="M5 3h14a2 2 0 0 1 2 2v10l-3.086-3.086a2 2 0 0 0-2.828 0L6 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </clipPath>
        <mask id={`la-image-moonlight-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g fill="#000" stroke="none">
            <path className="la-image__fx-moon" d="M9.6 6a3.1 3.1 0 1 0 2.9 4.3A2.9 2.9 0 0 1 9.6 6z" />
            <circle className="la-image__star-a" cx="13.9" cy="7.6" r=".95" />
            <circle className="la-image__star-b" cx="17.9" cy="7" r=".95" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#la-image-sky-${uid})`}>
        <circle className="la-image__sun" cx="9" cy="9" r="2" />
        <g mask={`url(#la-image-moonlight-${uid})`}>
          <path className="la-image__fx-night" fill="currentColor" stroke="none" d="M3 3h18v18H3z" />
        </g>
      </g>
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
    </svg>
  )
}

export default ImageIcon
