import { type SVGProps, useId } from 'react'

export interface DogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Good dog: it perks up its ears and lets its tongue hang out, gives one pant and a blink, and then the tongue slips
// back in and the ears come down.
const css = `
.la-dog .la-dog__fx-tongue, .la-dog .la-dog__fx-cut { transform-box: view-box; transform-origin: 12px 16.6px; transform: scale(1, 0); opacity: 0; }
.la-dog .la-dog__fx-ears, .la-dog .la-dog__fx-crown, .la-dog .la-dog__fx-ear { opacity: 0; }
.la-dog .la-dog__ear-l { transform-box: view-box; transform-origin: 9px 5px; }
.la-dog .la-dog__ear-r { transform-box: view-box; transform-origin: 15px 5px; }
.la-dog .la-dog__eyes { transform-box: view-box; transform-origin: 12px 14.25px; }
.la-dog:hover .la-dog__fx-tongue, .la-dog.la-on .la-dog__fx-tongue { animation: la-dog-fx-tongue 1.15s both; }
.la-dog:hover .la-dog__fx-cut, .la-dog.la-on .la-dog__fx-cut { animation: la-dog-fx-tongue 1.15s both; }
.la-dog:hover .la-dog__fx-crown, .la-dog.la-on .la-dog__fx-crown { animation: la-dog-fx-crown 1.15s both; }
.la-dog:hover .la-dog__ears, .la-dog.la-on .la-dog__ears { animation: la-dog-ears 1.15s both; }
.la-dog:hover .la-dog__fx-ears, .la-dog.la-on .la-dog__fx-ears { animation: la-dog-fx-ears 1.15s both; }
.la-dog:hover .la-dog__ear-l, .la-dog.la-on .la-dog__ear-l { animation: la-dog-ear-l 1.15s both; }
.la-dog:hover .la-dog__ear-r, .la-dog.la-on .la-dog__ear-r { animation: la-dog-ear-r 1.15s both; }
.la-dog:hover .la-dog__eyes, .la-dog.la-on .la-dog__eyes { animation: la-dog-eyes 1.15s both; }
.la-dog:hover .la-dog__face, .la-dog.la-on .la-dog__face { animation: la-dog-face 1.15s both; }
@keyframes la-dog-fx-tongue {
  0%, 11.3% { opacity: 1; transform: scaleY(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  30.43%, 37.39% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.96% { opacity: 1; transform: scaleY(.72); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.52%, 64.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.22% { opacity: 1; transform: scaleY(0); animation-timing-function: steps(1, end); }
  85.3%, 100% { opacity: 0; transform: scaleY(0); }
}
@keyframes la-dog-fx-crown {
  0%, 100% { opacity: 1; }
}
@keyframes la-dog-ears {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.3% { opacity: 0; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 1; }
}
@keyframes la-dog-fx-ears {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.3% { opacity: 1; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; }
}
@keyframes la-dog-ear-l {
  0%, 1.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.13%, 66.09% { opacity: 1; transform: translateX(0.5px) rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.65%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dog-ear-r {
  0%, 1.74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.13%, 66.09% { opacity: 1; transform: translateX(-0.5px) rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95.65%, 100% { opacity: 1; transform: none; }
}
@keyframes la-dog-eyes {
  0%, 40.87% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.96%, 49.57% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.52%, 100% { transform: none; }
}
@keyframes la-dog-face {
  0%, 1.74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 66.09% { transform: translateY(-1.3px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-dog .la-dog__fx-tongue, .la-dog .la-dog__fx-cut, .la-dog .la-dog__fx-crown, .la-dog .la-dog__ears, .la-dog .la-dog__fx-ears, .la-dog .la-dog__ear-l, .la-dog .la-dog__ear-r, .la-dog .la-dog__eyes, .la-dog .la-dog__face { animation: none !important; } }
`

export function DogIcon({ size = 24, animate, className, ...props }: DogIconProps) {
  const id = `la-dog-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-dog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-chin`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-dog__fx-cut" d="M9.8 16.8h4.4v3.6a2.2 2.2 0 0 1-4.4 0z" fill="#000" stroke="#000" strokeWidth={2.6} />
        </mask>
      </defs>
      <path mask={`url(#${id}-chin)`} d="M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309" />
      <path className="la-dog__ears" d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
      <g className="la-dog__fx-ears">
        <path className="la-dog__fx-crown" d="M10.151 5.235A7.5 7.5 0 0 1 14 5.277" />
        <path className="la-dog__ear-l la-dog__fx-ear" d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235" />
        <path className="la-dog__ear-r la-dog__fx-ear" d="M14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
      </g>
      <g className="la-dog__face">
        <g className="la-dog__eyes">
          <path d="M8 14v.5" />
          <path d="M16 14v.5" />
        </g>
        <path d="M11.25 16.25h1.5L12 17z" />
      </g>
      <path className="la-dog__fx-tongue" fill="currentColor" strokeWidth={0.8} d="M9.8 16.8h4.4v3.6a2.2 2.2 0 0 1-4.4 0z" />
    </svg>
  )
}

export default DogIcon
