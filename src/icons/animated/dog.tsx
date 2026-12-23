import { useId, type SVGProps } from 'react'

export interface DogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Happy dog: it perks up its ears, shuts its eyes with joy and pants, the big tongue lolling out over its chin and
// pumping three times while the ears flap along; then the tongue slips back in and the eyes open.
const css = `
.la-dog .la-dog__fx-tongue, .la-dog .la-dog__fx-cut, .la-dog .la-dog__fx-happy, .la-dog .la-dog__fx-ears { opacity: 0; }
.la-dog .la-dog__fx-tongue, .la-dog .la-dog__fx-cut { transform-box: view-box; transform-origin: 12px 16.6px; }
.la-dog .la-dog__fx-tongue-in, .la-dog .la-dog__fx-cut-in { transform-box: view-box; transform-origin: 12px 16.6px; }
.la-dog .la-dog__ear-l { transform-box: view-box; transform-origin: 9px 5px; }
.la-dog .la-dog__ear-r { transform-box: view-box; transform-origin: 15px 5px; }
.la-dog:hover .la-dog__fx-tongue, .la-dog.la-on .la-dog__fx-tongue,
.la-dog:hover .la-dog__fx-cut, .la-dog.la-on .la-dog__fx-cut { animation: la-dog-fx-tongue 1.2s steps(1, end) both; }
.la-dog:hover .la-dog__fx-tongue-in, .la-dog.la-on .la-dog__fx-tongue-in,
.la-dog:hover .la-dog__fx-cut-in, .la-dog.la-on .la-dog__fx-cut-in { animation: la-dog-fx-tongue-in 1.2s both; }
.la-dog:hover .la-dog__ears, .la-dog.la-on .la-dog__ears { animation: la-dog-ears 1.2s steps(1, end) both; }
.la-dog:hover .la-dog__fx-ears, .la-dog.la-on .la-dog__fx-ears { animation: la-dog-fx-ears 1.2s steps(1, end) both; }
.la-dog:hover .la-dog__ear-l, .la-dog.la-on .la-dog__ear-l { animation: la-dog-ear-l 1.2s both; }
.la-dog:hover .la-dog__ear-r, .la-dog.la-on .la-dog__ear-r { animation: la-dog-ear-r 1.2s both; }
.la-dog:hover .la-dog__eyes, .la-dog.la-on .la-dog__eyes { animation: la-dog-eyes 1.2s steps(1, end) both; }
.la-dog:hover .la-dog__fx-happy, .la-dog.la-on .la-dog__fx-happy { animation: la-dog-fx-happy 1.2s steps(1, end) both; }
.la-dog:hover .la-dog__face, .la-dog.la-on .la-dog__face { animation: la-dog-face 1.2s both; }
@keyframes la-dog-fx-tongue { 0% { opacity: 0; } 12% { opacity: 1; } 81%, 100% { opacity: 0; } }
@keyframes la-dog-fx-tongue-in {
  0% { transform: scaleY(.15); }
  12% { transform: scaleY(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: scaleY(.68); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: scaleY(.68); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { transform: scaleY(.68); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  74% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81% { transform: scaleY(.15); }
  100% { transform: scaleY(.15); }
}
@keyframes la-dog-ears { 0% { opacity: 1; } 4% { opacity: 0; } 90%, 100% { opacity: 1; } }
@keyframes la-dog-fx-ears { 0% { opacity: 0; } 4% { opacity: 1; } 90%, 100% { opacity: 0; } }
@keyframes la-dog-ear-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translateX(0.5px) rotate(15deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateX(0.5px) rotate(13deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: translateX(0.3px) rotate(4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38% { transform: translateX(0.5px) rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: translateX(0.3px) rotate(4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54% { transform: translateX(0.5px) rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { transform: translateX(0.3px) rotate(4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: translateX(0.5px) rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-dog-ear-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13% { transform: translateX(-0.5px) rotate(-15deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { transform: translateX(-0.5px) rotate(-13deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  30% { transform: translateX(-0.3px) rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38% { transform: translateX(-0.5px) rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46% { transform: translateX(-0.3px) rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  54% { transform: translateX(-0.5px) rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62% { transform: translateX(-0.3px) rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { transform: translateX(-0.5px) rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  90% { transform: none; }
  100% { transform: none; }
}
@keyframes la-dog-eyes { 0% { opacity: 1; } 10% { opacity: 0; } 80%, 100% { opacity: 1; } }
@keyframes la-dog-fx-happy { 0% { opacity: 0; } 10% { opacity: 1; } 80%, 100% { opacity: 0; } }
@keyframes la-dog-face {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: translateY(-1.6px); }
  76% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-dog .la-dog__fx-tongue, .la-dog .la-dog__fx-cut, .la-dog .la-dog__fx-tongue-in, .la-dog .la-dog__fx-cut-in, .la-dog .la-dog__ears, .la-dog .la-dog__fx-ears, .la-dog .la-dog__ear-l, .la-dog .la-dog__ear-r, .la-dog .la-dog__eyes, .la-dog .la-dog__fx-happy, .la-dog .la-dog__face { animation: none !important; } }
`

export function DogIcon({ size = 24, animate, className, ...props }: DogIconProps) {
  const id = `la-dog-${useId().replace(/\W/g, '')}`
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
        <mask id={id} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <path fill="#fff" stroke="none" d="M-4-4h32v32h-32z" />
          <g className="la-dog__fx-cut">
            <path className="la-dog__fx-cut-in" d="M9.8 16.8h4.4v3.6a2.2 2.2 0 0 1-4.4 0z" fill="#000" stroke="#000" strokeWidth={2.6} />
          </g>
        </mask>
      </defs>
      <path mask={`url(#${id})`} d="M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309" />
      <path className="la-dog__ears" d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
      <g className="la-dog__fx-ears">
        <path className="la-dog__fx-ears-top" d="M10.151 5.235A7.5 7.5 0 0 1 14 5.277" />
        <path className="la-dog__ear-l la-dog__fx-ears-l" d="M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235" />
        <path className="la-dog__ear-r la-dog__fx-ears-r" d="M14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
      </g>
      <g className="la-dog__face">
        <g className="la-dog__eyes">
          <path d="M8 14v.5" />
          <path d="M16 14v.5" />
        </g>
        <path className="la-dog__fx-happy" d="M6.9 14.7q1.2-2.2 2.4 0M14.7 14.7q1.2-2.2 2.4 0" />
        <path d="M11.25 16.25h1.5L12 17z" />
      </g>
      <g className="la-dog__fx-tongue">
        <path className="la-dog__fx-tongue-in" fill="currentColor" strokeWidth={.8} d="M9.8 16.8h4.4v3.6a2.2 2.2 0 0 1-4.4 0z" />
      </g>
    </svg>
  )
}

export default DogIcon
