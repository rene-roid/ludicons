import { type SVGProps, useId } from 'react'

export interface FormIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Required field: the first box is typed in, letter by letter, and it is sent off, but no: the second box is still
// empty, a star jumps up beside it and it shakes its head. It is quickly filled in too, the star goes, the whole form
// gives a satisfied nod, and it is wiped clean for the next one.
const css = `
.la-form .la-form__fx-one { opacity: 0; transform-box: view-box; transform-origin: 3px 8px; }
.la-form .la-form__fx-two { opacity: 0; transform-box: view-box; transform-origin: 3px 20px; }
.la-form .la-form__fx-star { opacity: 0; transform-box: view-box; transform-origin: 17px 14px; }
.la-form:hover .la-form__sheet, .la-form.la-on .la-form__sheet { animation: la-form-nod 1.45s both; }
.la-form:hover .la-form__second, .la-form.la-on .la-form__second { animation: la-form-no 1.45s both; }
.la-form:hover .la-form__fx-one, .la-form.la-on .la-form__fx-one { animation: la-form-one 1.45s steps(1, end) both; }
.la-form:hover .la-form__fx-two, .la-form.la-on .la-form__fx-two { animation: la-form-two 1.45s steps(1, end) both; }
.la-form:hover .la-form__fx-star, .la-form.la-on .la-form__fx-star { animation: la-form-star 1.45s both; }
.la-form:hover .la-form__wipe, .la-form.la-on .la-form__wipe { animation: la-form-wipe 1.45s both; }
@keyframes la-form-one {
  0% { opacity: 0; transform: scaleX(0); }
  4.83% { opacity: 1; transform: scaleX(0.23); }
  8.41% { opacity: 1; transform: scaleX(0.39); }
  12% { opacity: 1; transform: scaleX(0.54); }
  15.59% { opacity: 1; transform: scaleX(0.69); }
  19.17% { opacity: 1; transform: scaleX(0.85); }
  22.76% { opacity: 1; transform: none; }
  96.55% { opacity: 0; transform: none; }
}
@keyframes la-form-two {
  0% { opacity: 0; transform: scaleX(0); }
  55.86% { opacity: 1; transform: scaleX(0.26); }
  58.48% { opacity: 1; transform: scaleX(0.45); }
  61.03% { opacity: 1; transform: scaleX(0.63); }
  63.66% { opacity: 1; transform: scaleX(0.82); }
  66.21% { opacity: 1; transform: none; }
  96.55% { opacity: 0; transform: none; }
}
@keyframes la-form-no {
  0%, 30.34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.79% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.62% { transform: translateX(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.45% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.66%, 100% { transform: none; }
}
@keyframes la-form-star {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  30.34% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.24% { opacity: 1; transform: none; animation-timing-function: linear; }
  62.07% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.21% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  66.28%, 100% { opacity: 0; transform: scale(.4); }
}
@keyframes la-form-nod {
  0%, 68.97% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.1% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.38%, 100% { transform: none; }
}
@keyframes la-form-wipe {
  0%, 79.31% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  95.86% { transform: translateX(22px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-form .la-form__sheet, .la-form .la-form__second, .la-form .la-form__fx-one, .la-form .la-form__fx-two, .la-form .la-form__fx-star, .la-form .la-form__wipe { animation: none !important; } }
`

export function FormIcon({ size = 24, animate, className, ...props }: FormIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-form-ink-${uid}`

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
      className={`la-form${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={inkId}>
          <rect className="la-form__wipe" x="2" y="0" width="22" height="24" />
        </clipPath>
      </defs>
      <g className="la-form__sheet">
        <path d="M4 14h6" />
        <path d="M4 2h10" />
        <rect x="4" y="6" width="16" height="4" rx="1" />
        <g className="la-form__second">
          <rect x="4" y="18" width="16" height="4" rx="1" />
          <g clipPath={`url(#${inkId})`}>
            <rect className="la-form__fx-two" x="3" y="17" width="18" height="6" rx="2" fill="currentColor" stroke="none" />
          </g>
        </g>
        <g clipPath={`url(#${inkId})`}>
          <rect className="la-form__fx-one" x="3" y="5" width="18" height="6" rx="2" fill="currentColor" stroke="none" />
        </g>
        <path className="la-form__fx-star" strokeWidth={1.2} d="M17 12.4v3.2M15.6 13.2l2.8 1.6M18.4 13.2l-2.8 1.6" />
      </g>
    </svg>
  )
}

export default FormIcon
